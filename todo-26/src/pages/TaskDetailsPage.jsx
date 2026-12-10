import { useEffect, useState } from "react";
import { useParams, useNavigate, useLocation, Link } from "react-router-dom";
import {
  fetchToDoById,
  fetchListById,
  updateToDo,
  deleteToDo,
  createDummyListWithId,
} from "../services/toDoService.js";
import { getListMembers } from "../services/listMemberService.js";
import { isOverdue, isPastDate } from "../utils/dateUtil.js";
import WarningPopup from "../components/WarningPopup.jsx";
import { TextField, Typography, Button, MenuItem, Chip } from "@mui/material";
import dayjs from "dayjs";
import { DatePicker } from "@mui/x-date-pickers/DatePicker";
import { TimePicker } from "@mui/x-date-pickers/TimePicker";
import { LocalizationProvider } from "@mui/x-date-pickers";
import { AdapterDayjs } from "@mui/x-date-pickers/AdapterDayjs";
import "dayjs/locale/da";
import { getChipColor } from "../utils/chipUtils.js";
import UserChip from "../components/UserChip.jsx";
import { ArrowBackOutlined } from "@mui/icons-material";

const PRIORITY_OPTIONS = [
  "No Priority",
  "Low Priority",
  "Medium Priority",
  "High Priority",
];

const DIFFICULTY_OPTIONS = [
  "No Difficulty",
  "Low Difficulty",
  "Medium Difficulty",
  "High Difficulty",
];

export default function TaskDetailsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { listId, todoId } = useParams();

  // Resolve return destination from router state, defaulting to the parent list on direct visits
  const returnPath = location.state?.from || `/lists/${listId}`;

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [saveError, setSaveError] = useState(null);
  const [showWarning, setShowWarning] = useState(false);

  const [members, setMembers] = useState([]);
  const [list, setList] = useState(null);

  const [taskName, setTaskName] = useState("");
  const [dueDate, setDueDate] = useState("");
  const [dueTime, setDueTime] = useState("");
  const [priority, setPriority] = useState("");
  const [difficulty, setDifficulty] = useState("");
  const [assignee, setAssignee] = useState("");
  const [note, setNote] = useState("");

  // Keep track of the original date to allow overdue dates to stay, but not new dates in the past
  const [originalDueDate, setOriginalDueDate] = useState("");

  useEffect(() => {
    let cancelled = false; // ignore the result if the user navigates away first

    async function load() {
      setLoading(true);
      try {
        // Fetch the list, members of it and the todo item in parallel
        const pointer = createDummyListWithId(listId);
        const [list, listMembers, todo] = await Promise.all([
          fetchListById(listId),
          getListMembers(pointer),
          fetchToDoById(todoId),
        ]);
        if (cancelled) return;

        setMembers(listMembers);
        setList(list);
        setTaskName(todo.taskName ?? "");
        setDueDate(todo.dueDate ?? "");
        setOriginalDueDate(todo.dueDate ?? "");
        setDueTime(todo.dueTime ?? "");
        setPriority(todo.priority ?? "");
        setDifficulty(todo.difficulty ?? "");
        setAssignee(todo.assignee ?? "");
        setNote(todo.note ?? "");
      } catch (err) {
        if (!cancelled)
          setLoadError(
            "This task is not found, or you do not have access to it.",
          );
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [listId, todoId]);

  if (loading) return <Typography>Loading...</Typography>;

  if (loadError) {
    return (
      <div className="layout-column">
        <Typography color="error">{loadError}</Typography>
        <Typography component={Link} to={returnPath} className="text-link">
          <ArrowBackOutlined fontSize="small" />
          {returnPath === "/" ? "Back to home" : "Back to list"}
        </Typography>
      </div>
    );
  }

  function goBack() {
    // Came from inside the app (e.g., from a list page): pop the task entry so the stack stays clean
    if (window.history.state?.idx > 0) {
      navigate(-1);
    } else {
      // Direct visit or refreshed in a new tab: no earlier entry, so go to the fallback
      navigate(returnPath, { replace: true });
    }
  }

  async function handleSave(e) {
    e.preventDefault();
    if (taskName === "") {
      setSaveError("The task name cannot be empty.");
      return;
    }

    if (dueDate !== originalDueDate && isOverdue(dueDate, dueTime)) {
      setSaveError(
        isPastDate(dueDate)
          ? "The due date cannot be in the past."
          : "The due time cannot be in the past.",
      );
      return;
    }

    try {
      await updateToDo(todoId, {
        taskName,
        dueDate,
        dueTime,
        priority,
        difficulty,
        assignee,
        note,
      });
      goBack();
    } catch (err) {
      setSaveError(err.message || "Could not save the task.");
    }
  }

  async function handleDelete() {
    try {
      await deleteToDo(todoId);
      goBack();
    } catch (err) {
      setShowWarning(false);
      setSaveError("Could not delete the task.");
    }
  }

  const todayString = () => dayjs().format("YYYY-MM-DD");

  return (
    <div>
      <LocalizationProvider dateAdapter={AdapterDayjs} adapterLocale="da">
        <form className="layout-column" onSubmit={handleSave}>
          <Typography variant="h1">Task Details</Typography>

          <div className="layout-column">
            <div className="form-field">
              <TextField
                fullWidth
                label="Task Name"
                placeholder="Task name..."
                value={taskName}
                onChange={(e) => setTaskName(e.target.value)}
              />
            </div>

            <div className="form-field layout-row layout-equal-children">
              <DatePicker
                label="Due Date"
                // Can be left out when setting adapterLocale="da" in LocalizationProvider.
                // However, keep, if we want "-" instead of "." as separators.
                format="DD-MM-YYYY"
                displayWeekNumber
                minDate={dayjs(todayString())}
                value={dueDate ? dayjs(dueDate) : null}
                onChange={(v) => {
                  const valid = v && v.isValid();
                  setDueDate(valid ? v.format("YYYY-MM-DD") : "");
                  if (!valid) setDueTime("");
                }}
                slotProps={{ textField: { id: "due-date" } }}
              />

              <TimePicker
                label="Due Time"
                // Can be left out when setting adapterLocale="da" in LocalizationProvider
                // ampm={false}
                disabled={!dueDate}
                value={dueTime ? dayjs(`2000-01-01T${dueTime}`) : null} // Arbitrary dummy date for the time picker
                onChange={(v) =>
                  setDueTime(v && v.isValid() ? v.format("HH:mm") : "")
                }
                slotProps={{ textField: { id: "due-time" } }}
              />
            </div>

            <div className="form-field">
              <TextField
                select
                fullWidth
                label="Priority"
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                slotProps={{
                  select: {
                    // Display the selected priority as a color-coded chip
                    renderValue: (value) => (
                      <Chip label={value} color={getChipColor(value)} />
                    ),
                  },
                }}
              >
                {/* Render each priority option as a color-coded chip */}
                {PRIORITY_OPTIONS.map((option) => (
                  <MenuItem key={option} value={option}>
                    <Chip label={option} color={getChipColor(option)} />
                  </MenuItem>
                ))}
              </TextField>
            </div>

            <div className="form-field">
              <TextField
                select
                fullWidth
                label="Difficulty"
                value={difficulty}
                onChange={(e) => setDifficulty(e.target.value)}
                slotProps={{
                  select: {
                    // Display the selected difficulty as a color-coded chip
                    renderValue: (value) => (
                      <Chip label={value} color={getChipColor(value)} />
                    ),
                  },
                }}
              >
                {/* Render each difficulty option as a color-coded chip */}
                {DIFFICULTY_OPTIONS.map((option) => (
                  <MenuItem key={option} value={option}>
                    <Chip label={option} color={getChipColor(option)} />
                  </MenuItem>
                ))}
              </TextField>
            </div>

            <div className="form-field">
              <TextField
                select
                fullWidth
                label="Assigned to"
                // Fall back to "Unassigned" when when no assignee is selected
                value={assignee || "Unassigned"}
                onChange={(e) => setAssignee(e.target.value)}
                slotProps={{
                  select: {
                    // Display the selected assignee as a chip
                    renderValue: (value) => (
                      <UserChip username={value || "Unassigned"} />
                    ),
                  },
                }}
              >
                {/* Default unassigned option */}
                <MenuItem value="Unassigned">
                  <UserChip username="Unassigned" />
                </MenuItem>

                {/* List owner option */}
                <MenuItem value={list.get("owner").get("username")}>
                  <UserChip username={list.get("owner").get("username")} />
                </MenuItem>

                {/* List member options */}
                {members.map((member) => (
                  <MenuItem key={member.memberId} value={member.username}>
                    <UserChip username={member.username} />
                  </MenuItem>
                ))}
              </TextField>
            </div>

            <div className="form-field">
              <TextField
                fullWidth
                label="Notes"
                placeholder="Notes..."
                value={note}
                multiline
                minRows={3}
                maxRows={10}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>
          </div>
          <div className="form-field layout-row layout-equal-children">
            <Button type="submit" variant="contained">
              Save
            </Button>
            <Button
              type="button"
              variant="outlined"
              color="danger"
              onClick={() => setShowWarning(true)}
            >
              Delete
            </Button>
          </div>
          {saveError && (
            <Typography role="alert" color="error">
              {saveError}
            </Typography>
          )}
        </form>
      </LocalizationProvider>
      {showWarning && (
        <WarningPopup
          message={
            <div className="layout-column">
              <Typography>
                Are you sure that you want to permanently{" "}
                <strong className="text-emphasized">
                  delete the "{taskName}" task
                </strong>
                ?
              </Typography>
              <Typography>
                Once deleted, the task cannot be restored.
              </Typography>
            </div>
          }
          onConfirm={handleDelete}
          onClose={() => setShowWarning(false)}
        />
      )}
    </div>
  );
}
