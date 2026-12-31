import {
  BookingConfirmation,
  BookingFormErrors,
  BookingRequestInput,
  EventType,
  Pro,
} from "../types";

export const VALID_EVENT_TYPES: readonly EventType[] = [
  "wedding",
  "birthday",
  "corporate",
  "product_shoot",
  "other",
];

export interface BookingFormDraft {
  eventType: EventType | "";
  date: string;
  startTime: string;
  hours: string | number;
  address: string;
  notes?: string;
}

const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const TIME_REGEX = /^([01]\d|2[0-3]):([0-5]\d)$/;

function isValidEventType(value: string): value is EventType {
  return (VALID_EVENT_TYPES as readonly string[]).includes(value);
}

function parseValidDate(dateStr: string): Date | null {
  if (!DATE_REGEX.test(dateStr)) {
    return null;
  }

  const [year, month, day] = dateStr.split("-").map(Number);
  const parsed = new Date(year, month - 1, day);

  if (
    parsed.getFullYear() !== year ||
    parsed.getMonth() !== month - 1 ||
    parsed.getDate() !== day
  ) {
    return null;
  }

  return parsed;
}

export function validateBookingForm(
  draft: BookingFormDraft
): BookingFormErrors {
  const errors: BookingFormErrors = {};

  if (!draft.eventType || !isValidEventType(draft.eventType)) {
    errors.eventType = "Please select a valid event type.";
  }

  const trimmedDate = draft.date.trim();
  const parsedDate = parseValidDate(trimmedDate);
  if (!trimmedDate) {
    errors.date = "Event date is required (YYYY-MM-DD).";
  } else if (!parsedDate) {
    errors.date = "Enter a valid date in YYYY-MM-DD format.";
  } else {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (parsedDate < today) {
      errors.date = "Event date cannot be in the past.";
    }
  }

  const trimmedTime = draft.startTime.trim();
  if (!trimmedTime) {
    errors.startTime = "Start time is required (HH:mm).";
  } else if (!TIME_REGEX.test(trimmedTime)) {
    errors.startTime = "Enter a valid 24-hour time (e.g., 14:30).";
  }

  const parsedHours =
    typeof draft.hours === "number" ? draft.hours : Number(draft.hours.trim());
  if (
    !Number.isInteger(parsedHours) ||
    parsedHours < 1 ||
    parsedHours > 12
  ) {
    errors.hours = "Duration must be a whole number between 1 and 12 hours.";
  }

  const trimmedAddress = draft.address.trim();
  if (!trimmedAddress) {
    errors.address = "Event address is required.";
  } else if (trimmedAddress.length < 10) {
    errors.address = "Please enter a complete address (at least 10 characters).";
  }

  const trimmedNotes = draft.notes?.trim() ?? "";
  if (trimmedNotes.length > 500) {
    errors.notes = "Notes must be 500 characters or fewer.";
  }

  return errors;
}

export function hasBookingFormErrors(errors: BookingFormErrors): boolean {
  return Object.keys(errors).length > 0;
}

export function createBookingConfirmation(
  pro: Pro,
  input: BookingRequestInput
): BookingConfirmation {
  const randomSuffix = Math.floor(100000 + Math.random() * 900000);

  return {
    ...input,
    requestId: `REQ-${randomSuffix}`,
    proName: pro.name,
    estimatedTotal: pro.hourlyRate * input.hours,
    submittedAt: new Date().toISOString(),
  };
}
