// Demo data and booking rules for the peer tutoring demo.
// Everything here is made up. Nothing is sent anywhere or paid.

export const STORAGE_KEY = "peerTutoringDemoBookings";

export const tutors = [
  {
    id: "ava",
    name: "Ava",
    subjects: ["Calculus I", "Statistics"],
    price: 18,
    slots: [
      { id: "ava-tue-4pm", label: "Tue 4:00 PM", part: "weekday" },
      { id: "ava-thu-6pm", label: "Thu 6:00 PM", part: "weekday" },
      { id: "ava-sat-10am", label: "Sat 10:00 AM", part: "weekend" },
    ],
  },
  {
    id: "ben",
    name: "Ben",
    subjects: ["Intro Programming", "Data Structures"],
    price: 20,
    slots: [
      { id: "ben-mon-5pm", label: "Mon 5:00 PM", part: "weekday" },
      { id: "ben-wed-7pm", label: "Wed 7:00 PM", part: "weekday" },
      { id: "ben-fri-3pm", label: "Fri 3:00 PM", part: "weekday" },
    ],
  },
  {
    id: "chloe",
    name: "Chloe",
    subjects: ["Chemistry", "Biology"],
    price: 16,
    slots: [
      { id: "chloe-tue-6pm", label: "Tue 6:00 PM", part: "weekday" },
      { id: "chloe-wed-4pm", label: "Wed 4:00 PM", part: "weekday" },
    ],
  },
  {
    id: "dev",
    name: "Dev",
    subjects: ["Calculus I", "Physics"],
    price: 22,
    slots: [
      { id: "dev-mon-7pm", label: "Mon 7:00 PM", part: "weekday" },
      { id: "dev-sat-1pm", label: "Sat 1:00 PM", part: "weekend" },
    ],
  },
  {
    id: "elena",
    name: "Elena",
    subjects: ["Statistics"],
    price: 17,
    slots: [],
  },
];

export const preferences = [
  { value: "any", label: "Any day" },
  { value: "weekday", label: "Weekdays" },
  { value: "weekend", label: "Weekends" },
];

export const sessionNote = "50-minute session, online or on campus";

export const formatPrice = (price) => `$${price}`;

export const allSubjects = () =>
  [...new Set(tutors.flatMap((tutor) => tutor.subjects))].sort();

export const findTutor = (tutorId) =>
  tutors.find((tutor) => tutor.id === tutorId);

export const findSlot = (tutorId, slotId) =>
  findTutor(tutorId)?.slots.find((slot) => slot.id === slotId);

// A saved booking is only trusted if it has the shape this site wrote
// and still points at a real tutor and slot.
const isValidBooking = (booking) =>
  Boolean(booking) &&
  typeof booking.reference === "string" &&
  /^TUT-[A-Z0-9]{6}$/.test(booking.reference) &&
  typeof booking.tutorId === "string" &&
  typeof booking.slotId === "string" &&
  Boolean(findSlot(booking.tutorId, booking.slotId)) &&
  (booking.subject === undefined ||
    findTutor(booking.tutorId).subjects.includes(booking.subject));

export const loadBookings = (storage) => {
  try {
    const saved = storage.getItem(STORAGE_KEY);
    if (!saved) return [];
    const parsed = JSON.parse(saved);
    if (!Array.isArray(parsed)) return [];
    const seen = new Set();
    return parsed.filter((booking) => {
      if (!isValidBooking(booking) || seen.has(booking.slotId)) return false;
      seen.add(booking.slotId);
      return true;
    });
  } catch {
    return [];
  }
};

export const saveBookings = (storage, bookings) => {
  try {
    storage.setItem(STORAGE_KEY, JSON.stringify(bookings));
    return true;
  } catch {
    return false;
  }
};

export const openSlots = (tutor, bookings) =>
  tutor.slots.filter(
    (slot) => !bookings.some((booking) => booking.slotId === slot.id),
  );

const makeReference = (random) => {
  const letters = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "";
  for (let index = 0; index < 6; index += 1) {
    code += letters[Math.floor(random() * letters.length)];
  }
  return `TUT-${code}`;
};

// Returns { ok: true, booking, bookings } or { ok: false, error, field }.
// A tutor who teaches several subjects needs the subject chosen first.
export const createBooking = (
  bookings,
  tutorId,
  slotId,
  { subject = "", random = Math.random, now = () => new Date() } = {},
) => {
  const tutor = findTutor(tutorId);
  const slot = findSlot(tutorId, slotId);
  if (!tutor || !slot) {
    return { ok: false, error: "Choose a time before confirming." };
  }
  const chosen =
    subject || (tutor.subjects.length === 1 ? tutor.subjects[0] : "");
  if (!chosen) {
    return {
      ok: false,
      field: "subject",
      error: `Choose a subject for ${tutor.name} before confirming.`,
    };
  }
  if (!tutor.subjects.includes(chosen)) {
    return {
      ok: false,
      field: "subject",
      error: `${tutor.name} does not teach ${chosen}. Choose another subject.`,
    };
  }
  if (bookings.some((booking) => booking.slotId === slotId)) {
    return {
      ok: false,
      error: `${tutor.name} at ${slot.label} is already booked. Choose another time.`,
    };
  }
  const booking = {
    reference: makeReference(random),
    tutorId,
    slotId,
    subject: chosen,
    price: tutor.price,
    confirmedAt: now().toISOString(),
  };
  return { ok: true, booking, bookings: [...bookings, booking] };
};

export const cancelBooking = (bookings, reference) =>
  bookings.filter((booking) => booking.reference !== reference);

// Version B: recommend one tutor from a subject and a day preference.
// The tutor with the lowest price among those with a matching open time wins;
// ties go to the earlier name so the answer never changes between visits.
export const matchTutor = ({ subject, when }, bookings) => {
  const matches = tutors
    .filter((tutor) => tutor.subjects.includes(subject))
    .map((tutor) => ({
      tutor,
      slots: openSlots(tutor, bookings).filter(
        (slot) => when === "any" || slot.part === when,
      ),
    }))
    .filter((match) => match.slots.length > 0)
    .sort(
      (first, second) =>
        first.tutor.price - second.tutor.price ||
        first.tutor.name.localeCompare(second.tutor.name),
    );
  return matches[0] ?? null;
};
