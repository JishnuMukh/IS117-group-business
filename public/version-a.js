// Version A: browse first. Tutors, prices and open times are all on one page.
import { createBooking, formatPrice, openSlots, tutors } from "./booking.js";
import {
  createBookingsPanel,
  createSlotOption,
  describeChoice,
  readChoice,
} from "./ui.js";

const form = document.querySelector("#booking-form");
const tutorList = document.querySelector("#tutor-list");
const choiceError = document.querySelector("#choice-error");
const choiceSummary = document.querySelector("#choice-summary");
const confirmMessage = document.querySelector("#confirm-message");
const confirmText = document.querySelector("#confirm-text");

const panel = createBookingsPanel({
  list: document.querySelector("#bookings-list"),
  empty: document.querySelector("#bookings-empty"),
  status: document.querySelector("#bookings-status"),
  count: document.querySelector("#bookings-count"),
});

const renderTutors = (bookings) => {
  tutorList.replaceChildren();
  tutors.forEach((tutor) => {
    const item = document.createElement("li");
    item.className = "tutor-card";

    const name = document.createElement("h3");
    name.textContent = tutor.name;
    const details = document.createElement("p");
    details.className = "tutor-details";
    details.textContent = `${tutor.subjects.join(", ")} · ${formatPrice(tutor.price)} per session`;
    item.append(name, details);

    const slots = openSlots(tutor, bookings);
    if (slots.length === 0) {
      const none = document.createElement("p");
      none.className = "no-times";
      none.textContent = "No open times right now.";
      item.append(none);
    } else {
      const group = document.createElement("fieldset");
      const legend = document.createElement("legend");
      legend.textContent = `Open times for ${tutor.name}`;
      const options = document.createElement("div");
      options.className = "slot-options";
      slots.forEach((slot) => options.append(createSlotOption(tutor, slot)));
      group.append(legend, options);
      item.append(group);
    }
    tutorList.append(item);
  });
};

const showChoice = () => {
  const choice = readChoice(form);
  choiceSummary.textContent = choice
    ? `Your choice: ${describeChoice(choice.tutorId, choice.slotId)} per session.`
    : "You have not chosen a time yet.";
};

form.addEventListener("change", () => {
  choiceError.hidden = true;
  confirmMessage.hidden = true;
  showChoice();
});

form.addEventListener("submit", (event) => {
  event.preventDefault();
  confirmMessage.hidden = true;
  const choice = readChoice(form);
  if (!choice) {
    choiceError.textContent = "Choose a time before confirming.";
    choiceError.hidden = false;
    form.querySelector('input[name="slot"]')?.focus();
    return;
  }
  const result = createBooking(panel.bookings, choice.tutorId, choice.slotId);
  if (!result.ok) {
    choiceError.textContent = result.error;
    choiceError.hidden = false;
    return;
  }
  choiceError.hidden = true;
  const saved = panel.replace(result.bookings);
  const description = describeChoice(choice.tutorId, choice.slotId);
  confirmText.textContent = saved
    ? `Demo booking confirmed: ${description}. Reference ${result.booking.reference}. It is saved in this browser and listed under My demo bookings.`
    : `Demo booking confirmed: ${description}. Reference ${result.booking.reference}. This browser would not save it, so it will be gone after a reload.`;
  confirmMessage.hidden = false;
});

// Booked times disappear from the list, so redraw whenever bookings change.
panel.onChange((bookings) => {
  renderTutors(bookings);
  showChoice();
});
