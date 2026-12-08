// Version A: browse first. Tutors, prices and open times are all on one page.
import {
  allSubjects,
  createBooking,
  formatPrice,
  openSlots,
  sessionNote,
  tutors,
} from "./booking.js";
import {
  createBookingsPanel,
  createSlotOption,
  describeChoice,
  readChoice,
} from "./ui.js";

const form = document.querySelector("#booking-form");
const subjectFilter = document.querySelector("#subject-filter");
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

allSubjects().forEach((subject) => {
  const option = document.createElement("option");
  option.value = subject;
  option.textContent = subject;
  subjectFilter.append(option);
});

const renderTutors = (bookings) => {
  const previous = readChoice(form);
  tutorList.replaceChildren();
  tutors
    .filter(
      (tutor) =>
        !subjectFilter.value || tutor.subjects.includes(subjectFilter.value),
    )
    .forEach((tutor) => {
      const item = document.createElement("li");
      item.className = "tutor-card";

      const name = document.createElement("h3");
      name.textContent = tutor.name;
      const details = document.createElement("p");
      details.className = "tutor-details";
      details.textContent = `${tutor.subjects.join(", ")} · ${formatPrice(tutor.price)} per session`;
      const note = document.createElement("p");
      note.className = "tutor-details";
      note.textContent = `${sessionNote}.`;
      item.append(name, details, note);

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
  // Keep the chosen time when the list is redrawn and that time is still shown.
  if (previous) {
    const again = form.querySelector(
      `input[name="slot"][value="${previous.tutorId}:${previous.slotId}"]`,
    );
    if (again) again.checked = true;
  }
};

const showChoice = () => {
  const choice = readChoice(form);
  if (!choice) {
    choiceSummary.textContent = "You have not chosen a time yet.";
    return;
  }
  const description = describeChoice(
    choice.tutorId,
    choice.slotId,
    subjectFilter.value,
  );
  choiceSummary.textContent = subjectFilter.value
    ? `Your choice: ${description} per session.`
    : `Your choice: ${description} per session. Choose a subject above to finish.`;
};

subjectFilter.addEventListener("change", () => renderTutors(panel.bookings));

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
  const result = createBooking(panel.bookings, choice.tutorId, choice.slotId, {
    subject: subjectFilter.value,
  });
  if (!result.ok) {
    choiceError.textContent = result.error;
    choiceError.hidden = false;
    if (result.field === "subject") subjectFilter.focus();
    return;
  }
  choiceError.hidden = true;
  const saved = panel.replace(result.bookings);
  const description = describeChoice(
    choice.tutorId,
    choice.slotId,
    result.booking.subject,
  );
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
