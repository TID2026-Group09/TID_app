import { isOverdue, isPastDate } from "./dateUtil.js";

// Returns an error message, or null if the task is valid
export function validateTask({ taskName, dueDate, dueTime, originalDueDate }) {
  if (taskName.trim() === "") {
    return "The task name cannot be empty.";
  }

  // Overdue dates may stay, but a new date cannot be in the past
  if (dueDate !== originalDueDate && isOverdue(dueDate, dueTime)) {
    return isPastDate(dueDate)
      ? "The due date cannot be in the past."
      : "The due time cannot be in the past.";
  }

  return null;
}