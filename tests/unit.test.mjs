import { test } from "node:test";
import assert from "node:assert/strict";
import {
  STORAGE_KEY,
  allSubjects,
  cancelBooking,
  createBooking,
  loadBookings,
  matchTutor,
  openSlots,
  saveBookings,
  tutors,
} from "../public/booking.js";

const fakeStorage = (initial) => {
  const data = new Map(initial === undefined ? [] : [[STORAGE_KEY, initial]]);
  return {
    getItem: (key) => data.get(key) ?? null,
    setItem: (key, value) => data.set(key, value),
  };
};

const steady = () => 0;
const subject = { subject: "Calculus I" };
const fixedNow = () => new Date("2026-12-07T12:00:00Z");

test("every tutor has a price and unique slot ids", () => {
  const ids = tutors.flatMap((tutor) => tutor.slots.map((slot) => slot.id));
  assert.equal(new Set(ids).size, ids.length);
  for (const tutor of tutors) assert.ok(tutor.price > 0, tutor.id);
});

test("a booking takes the chosen time and keeps the tutor's price", () => {
  const result = createBooking([], "ava", "ava-tue-4pm", {
    subject: "Calculus I",
    random: steady,
    now: fixedNow,
  });
  assert.equal(result.ok, true);
  assert.equal(result.booking.reference, "TUT-AAAAAA");
  assert.equal(result.booking.price, 18);
  assert.equal(result.booking.subject, "Calculus I");
  assert.equal(result.bookings.length, 1);
});

test("the same time cannot be booked twice", () => {
  const first = createBooking([], "ava", "ava-tue-4pm", subject);
  const second = createBooking(first.bookings, "ava", "ava-tue-4pm", subject);
  assert.equal(second.ok, false);
  assert.match(second.error, /already booked/);
});

test("a tutor who teaches several subjects needs the subject chosen", () => {
  const missing = createBooking([], "ava", "ava-tue-4pm");
  assert.equal(missing.ok, false);
  assert.equal(missing.field, "subject");
  assert.match(missing.error, /Choose a subject for Ava/);
  const wrong = createBooking([], "ava", "ava-tue-4pm", { subject: "Physics" });
  assert.equal(wrong.ok, false);
  assert.equal(wrong.field, "subject");
  assert.match(wrong.error, /does not teach Physics/);
});

test("bookings saved before subjects were stored still load, bad subjects do not", () => {
  const old = {
    reference: "TUT-AAAAAA",
    tutorId: "ava",
    slotId: "ava-tue-4pm",
  };
  assert.equal(loadBookings(fakeStorage(JSON.stringify([old]))).length, 1);
  const withSubject = { ...old, subject: "Statistics" };
  assert.equal(
    loadBookings(fakeStorage(JSON.stringify([withSubject]))).length,
    1,
  );
  const bad = { ...old, subject: "Physics" };
  assert.equal(loadBookings(fakeStorage(JSON.stringify([bad]))).length, 0);
});

test("an unknown tutor or time is refused", () => {
  assert.equal(createBooking([], "ava", "ben-mon-5pm").ok, false);
  assert.equal(createBooking([], "nobody", "x").ok, false);
  assert.equal(createBooking([], "", "").ok, false);
});

test("a booked time stops showing as open and cancelling opens it again", () => {
  const ava = tutors.find((tutor) => tutor.id === "ava");
  const booked = createBooking([], "ava", "ava-tue-4pm", subject);
  assert.equal(openSlots(ava, booked.bookings).length, 2);
  const cancelled = cancelBooking(booked.bookings, booked.booking.reference);
  assert.equal(openSlots(ava, cancelled).length, 3);
});

test("saved bookings come back after a reload", () => {
  const storage = fakeStorage();
  const made = createBooking([], "ben", "ben-wed-7pm", {
    subject: "Intro Programming",
  });
  assert.equal(saveBookings(storage, made.bookings), true);
  assert.deepEqual(loadBookings(storage), made.bookings);
});

test("damaged or foreign saved data is ignored instead of breaking the page", () => {
  assert.deepEqual(loadBookings(fakeStorage("not json")), []);
  assert.deepEqual(loadBookings(fakeStorage('{"a":1}')), []);
  assert.deepEqual(loadBookings(fakeStorage("null")), []);
  const bad = JSON.stringify([
    { reference: "TUT-AAAAAA", tutorId: "ava", slotId: "gone" },
    { reference: "hello", tutorId: "ava", slotId: "ava-tue-4pm" },
    null,
  ]);
  assert.deepEqual(loadBookings(fakeStorage(bad)), []);
});

test("two saved bookings for the same time keep only the first", () => {
  const one = createBooking([], "dev", "dev-sat-1pm", {
    subject: "Physics",
    random: steady,
  });
  const copy = { ...one.booking, reference: "TUT-BBBBBB" };
  const loaded = loadBookings(fakeStorage(JSON.stringify([one.booking, copy])));
  assert.equal(loaded.length, 1);
  assert.equal(loaded[0].reference, "TUT-AAAAAA");
});

test("saving reports false when the browser refuses to store", () => {
  const refusing = {
    getItem: () => null,
    setItem: () => {
      throw new Error("blocked");
    },
  };
  assert.equal(saveBookings(refusing, []), false);
  assert.deepEqual(
    loadBookings({
      getItem: () => {
        throw new Error("blocked");
      },
    }),
    [],
  );
});

test("the match picks the cheapest tutor with a matching open time", () => {
  const match = matchTutor({ subject: "Calculus I", when: "any" }, []);
  assert.equal(match.tutor.id, "ava");
  const weekend = matchTutor({ subject: "Calculus I", when: "weekend" }, []);
  assert.deepEqual(
    weekend.slots.map((slot) => slot.id),
    ["ava-sat-10am"],
  );
});

test("the match skips a tutor with no open times and moves on when times are taken", () => {
  assert.equal(
    matchTutor({ subject: "Statistics", when: "any" }, []).tutor.id,
    "ava",
  );
  const taken = ["ava-tue-4pm", "ava-thu-6pm", "ava-sat-10am"].map(
    (slotId) => ({
      slotId,
    }),
  );
  assert.equal(
    matchTutor({ subject: "Calculus I", when: "any" }, taken).tutor.id,
    "dev",
  );
  assert.equal(matchTutor({ subject: "Statistics", when: "any" }, taken), null);
});

test("no match is reported as null when nobody has that day open", () => {
  assert.equal(matchTutor({ subject: "Chemistry", when: "weekend" }, []), null);
  assert.equal(matchTutor({ subject: "Latin", when: "any" }, []), null);
});

test("the subject list is sorted and has no duplicates", () => {
  const subjects = allSubjects();
  assert.deepEqual(subjects, [...new Set(subjects)].sort());
  assert.ok(subjects.includes("Calculus I"));
});
