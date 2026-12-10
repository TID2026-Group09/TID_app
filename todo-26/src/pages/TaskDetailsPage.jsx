import { useState } from "react";
import { useParams, useNavigate, useLocation, Link } from "react-router-dom";
import {
  updateToDo,
  deleteToDo,
} from "../services/toDoService.js";
import { useTaskDetails } from "../hooks/useTaskDetails.js";
import {
  PRIORITY_OPTIONS,
  DIFFICULTY_OPTIONS,
} from "../constants/taskOptions.js";
import { validateTask } from "../utils/taskValidationUtil.js";
import DeleteTaskPopup from "../components/popups/DeleteTaskPopup.jsx";
import LevelSelect from "../components/TaskDetails/LevelSelect.jsx";
import DueDateTimeFields from "../components/TaskDetails/DueDateTimeFields.jsx";
import AssigneeSelect from "../components/TaskDetails/AssigneeSelect.jsx";
import { TextField, Typography, Button } from "@mui/material";
import { ArrowBackOutlined } from "@mui/icons-material";

export default function TaskDetailsPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const { listId, todoId } = useParams();

  // Resolve return destination from router state, defaulting to the parent list on direct visits
  const returnPath = location.state?.from || `/lists/${listId}`;
  const {
    loading,
    loadError,
    list,
    members,
    originalDueDate,
    values,
    setters,
  } = useTaskDetails(listId, todoId);

  const { taskName, dueDate, dueTime, priority, difficulty, assignee, note } =
    values;
  const {
    setTaskName,
    setDueDate,
    setDueTime,
    setPriority,
    setDifficulty,
    setAssignee,
    setNote,
  } = setters;

  const [saveError, setSaveError] = useState(null);
  const [showWarning, setShowWarning] = useState(false);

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

  // List of people that can be assigned to the task (owner and members)
  const assignableUsernames = [
    list.get("owner").get("username"),
    ...members.map((member) => member.username),
  ];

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
    const error = validateTask({ taskName, dueDate, dueTime, originalDueDate });
    if (error) {
      setSaveError(error);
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

  return (
    <div>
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

          <div className="form-field">
            <DueDateTimeFields
              dueDate={dueDate}
              dueTime={dueTime}
              onDueDateChange={setDueDate}
              onDueTimeChange={setDueTime}
            />
          </div>

          <div className="form-field">
            <LevelSelect
              label="Priority"
              value={priority}
              onChange={setPriority}
              options={PRIORITY_OPTIONS}
            />
          </div>

          <div className="form-field">
            <LevelSelect
              label="Difficulty"
              value={difficulty}
              onChange={setDifficulty}
              options={DIFFICULTY_OPTIONS}
            />
          </div>

          <div className="form-field">
            <AssigneeSelect
              value={assignee}
              onChange={setAssignee}
              usernames={assignableUsernames}
            />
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

      {showWarning && (
        <DeleteTaskPopup
          taskName={taskName}
          onConfirm={handleDelete}
          onClose={() => setShowWarning(false)}
        />
      )}
    </div>
  );
}
