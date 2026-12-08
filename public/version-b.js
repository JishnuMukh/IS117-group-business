// Version B: match first. The student answers two questions, then sees one
// recommended tutor with that tutor's price and open times.
import {
  allSubjects,
  createBooking,
  formatPrice,
  matchTutor,
  preferences,
  sessionNote,
} from "./booking.js";
import {
  createBookingsPanel,
  createSlotOption,
  describeChoice,
  readChoice,
} from "./ui.js";

const matchForm = document.querySelector("#match-form");
const subjectSelect = document.querySelector("#subject");
const subjectError = document.querySelector("#subject-error");
const dayOptions = document.querySelector("#day-options");
const result = document.querySelector("#match-result");
const resultText = document.querySelector("#match-text");
const slotForm = document.querySelector("#slot-form");
const slotOptions = document.querySelector("#slot-options");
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
  subjectSelect.append(option);
});

preferences.forEach((preference, index) => {
  const label = document.createElement("label");
  label.className = "choice-option";
  const input = document.createElement("input");
  input.type = "radio";
  input.name = "when";
  input.value = preference.value;
  input.checked = index === 0;
  const text = document.createElement("span");
  text.textContent = preference.label;
  label.append(input, text);
  dayOptions.append(label);
});

let current = null;

const showMatch = () => {
  const subject = subjectSelect.value;
  const when = matchForm.querySelector('input[name="when"]:checked').value;
  const match = matchTutor({ subject, when }, panel.bookings);
  slotOptions.replaceChildren();
  choiceError.hidden = true;
  confirmMessage.hidden = true;
  current = match && { ...match, subject };
  choiceSummary.textContent = "You have not chosen a time yet.";
  result.hidden = false;
  if (!match) {
    const label = preferences
      .find((preference) => preference.value === when)
      .label.toLowerCase();
    resultText.textContent = `No tutor has an open time for ${subject} on ${label} right now. Try another day choice or subject.`;
    slotForm.hidden = true;
    return;
  }
  const { tutor } = match;
  resultText.textContent = `Your match for ${subject} is ${tutor.name}, ${formatPrice(tutor.price)} per session. ${tutor.name} also helps with ${tutor.subjects.filter((item) => item !== subject).join(", ") || "no other subjects"}. ${sessionNote}.`;
  match.slots.forEach((slot) =>
    slotOptions.append(createSlotOption(tutor, slot)),
  );
  slotForm.hidden = false;
};

matchForm.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!subjectSelect.value) {
    subjectError.hidden = false;
    subjectSelect.setAttribute("aria-invalid", "true");
    subjectSelect.focus();
    return;
  }
  panel.clearStatus();
  showMatch();
  document.querySelector("#match-heading").focus();
});

matchForm.addEventListener("change", () => {
  subjectError.hidden = true;
  subjectSelect.removeAttribute("aria-invalid");
});

slotForm.addEventListener("change", () => {
  choiceError.hidden = true;
  const choice = readChoice(slotForm);
  choiceSummary.textContent = choice
    ? `Your choice: ${describeChoice(choice.tutorId, choice.slotId, current.subject)} per session.`
    : "You have not chosen a time yet.";
});

slotForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const choice = readChoice(slotForm);
  if (!choice) {
    choiceError.textContent = "Choose a time before confirming.";
    choiceError.hidden = false;
    slotForm.querySelector('input[name="slot"]')?.focus();
    return;
  }
  const booking = createBooking(panel.bookings, choice.tutorId, choice.slotId, {
    subject: current.subject,
  });
  if (!booking.ok) {
    choiceError.textContent = booking.error;
    choiceError.hidden = false;
    return;
  }
  panel.clearStatus();
  const saved = panel.replace(booking.bookings);
  const description = describeChoice(
    choice.tutorId,
    choice.slotId,
    booking.booking.subject,
  );
  confirmText.textContent = saved
    ? `Demo booking confirmed: ${description}. Reference ${booking.booking.reference}. It is saved in this browser and listed under My demo bookings.`
    : `Demo booking confirmed: ${description}. Reference ${booking.booking.reference}. This browser would not save it, so it will be gone after a reload.`;
  result.hidden = true;
  confirmMessage.hidden = false;
  confirmMessage.focus();
});

// A cancelled booking opens a time again, so redraw the match while it is showing.
panel.onChange(() => {
  if (!current || result.hidden) return;
  showMatch();
});
