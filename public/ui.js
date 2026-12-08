import {
  cancelBooking,
  findSlot,
  findTutor,
  formatPrice,
  loadBookings,
  saveBookings,
} from "./booking.js";

// "Ava (Calculus I), Tue 4:00 PM, $18"
export const describeChoice = (tutorId, slotId, subject = "") => {
  const tutor = findTutor(tutorId);
  const slot = findSlot(tutorId, slotId);
  const who = subject ? `${tutor.name} (${subject})` : tutor.name;
  return `${who}, ${slot.label}, ${formatPrice(tutor.price)}`;
};

// One radio per open time. The value holds both ids so a single group
// of radios can span several tutors.
export const createSlotOption = (tutor, slot) => {
  const label = document.createElement("label");
  label.className = "slot-option";
  const input = document.createElement("input");
  input.type = "radio";
  input.name = "slot";
  input.value = `${tutor.id}:${slot.id}`;
  const text = document.createElement("span");
  text.textContent = slot.label;
  label.append(input, text);
  return label;
};

export const readChoice = (form) => {
  const selected = form.querySelector('input[name="slot"]:checked');
  if (!selected) return null;
  const [tutorId, slotId] = selected.value.split(":");
  return { tutorId, slotId };
};

// The "My demo bookings" list. It is saved in this browser only.
export const createBookingsPanel = ({ list, empty, status, count }) => {
  let bookings = loadBookings(window.localStorage);
  const listeners = [];

  const render = () => {
    count.textContent = String(bookings.length);
    empty.hidden = bookings.length > 0;
    list.replaceChildren();
    bookings.forEach((booking) => {
      const item = document.createElement("li");
      const text = document.createElement("span");
      text.textContent = `${booking.reference} · ${describeChoice(booking.tutorId, booking.slotId, booking.subject)}`;
      const cancel = document.createElement("button");
      cancel.type = "button";
      cancel.className = "text-button";
      cancel.dataset.reference = booking.reference;
      cancel.textContent = "Cancel";
      cancel.setAttribute("aria-label", `Cancel booking ${booking.reference}`);
      item.append(text, cancel);
      list.append(item);
    });
    listeners.forEach((listener) => listener(bookings));
  };

  list.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-reference]");
    if (!button) return;
    const reference = button.dataset.reference;
    bookings = cancelBooking(bookings, reference);
    saveBookings(window.localStorage, bookings);
    render();
    status.textContent = `Cancelled ${reference}. That time is open again.`;
    (
      list.querySelector("button") ?? document.querySelector("#main h1")
    ).focus();
  });

  render();

  return {
    get bookings() {
      return bookings;
    },
    // Returns false when the browser would not keep the booking.
    replace(next) {
      bookings = next;
      const saved = saveBookings(window.localStorage, bookings);
      render();
      return saved;
    },
    clearStatus() {
      status.textContent = "";
    },
    onChange(listener) {
      listeners.push(listener);
      listener(bookings);
    },
  };
};
