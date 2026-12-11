import dayjs from "dayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import "dayjs/locale/da";

export default function DueDateTimeFields({
  dueDate, // "YYYY-MM-DD" or ""
  dueTime, // "HH:mm" or ""
  onDueDateChange,
  onDueTimeChange,
}) {
  function handleDateChange(v) {
    const valid = v && v.isValid();
    onDueDateChange(valid ? v.format("YYYY-MM-DD") : "");
    // A time without a date is not allowed, so clear it with the date
    if (!valid) onDueTimeChange("");
  }

  function handleTimeChange(v) {
    onDueTimeChange(v && v.isValid() ? v.format("HH:mm") : "");
  }

  return (
    <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="da">
      <div className="layout-row layout-equal-children">
        <DatePicker
          label="Due Date"
          // Can be left out when setting adapterLocale="da".
          // However, keep, if we want "-" instead of "." as separators.
          format="DD-MM-YYYY"
          displayWeekNumber
          minDate={dayjs().startOf("day")}
          value={dueDate ? dayjs(dueDate) : null}
          onChange={handleDateChange}
          slotProps={{ textField: { id: "due-date" } }}
        />

        <TimePicker
          label="Due Time"
          disabled={!dueDate}
          value={dueTime ? dayjs(`2000-01-01T${dueTime}`) : null} // Arbitrary dummy date for the time picker
          onChange={handleTimeChange}
          slotProps={{ textField: { id: "due-time" } }}
        />
      </div>
    </LocalizationProvider>
  );
}
