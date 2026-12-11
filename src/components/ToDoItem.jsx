import { useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import DeleteTaskPopup from "./popups/DeleteTaskPopup.jsx";
import { IconButton, Chip } from "@mui/material";
import UserChip from "./UserChip";
import { isOverdue, formatDate } from "../utils/dateUtil";
import { getChipColor, shouldShowChip } from "../utils/chipUtils";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import StickyNote2OutlinedIcon from "@mui/icons-material/StickyNote2Outlined";

export default function ToDoItem({
  ToDoElem,
  onToggle,
  onRemove,
  listId: listIdProp, // passed on pages that show tasks from several lists, i.e., LandingPage
  compact = false, // hides priority and difficulty chips
  alwaysShowAssignee = false, // shows assignee chip even if the assignee is unassigned
}) {
  const [showWarning, setShowWarning] = useState(false);
  const navigate = useNavigate();
  const params = useParams();
  const { pathname } = useLocation();

  // The prop wins; otherwise fall back to the :listId in the URL
  const listId = listIdProp ?? params.listId;

  // Store the current page's path from useLocation(), such as "/" or "/lists/abc"
  function openDetails() {
    navigate(`/lists/${listId}/${ToDoElem.id}`, {
      state: { from: pathname },
    });
  }

  // Landing page: show the date if a due date exists (as before).
  // List page: use shouldShowChip (as before).
  const showDateChip = compact
    ? Boolean(ToDoElem.dueDate)
    : shouldShowChip(formatDate(ToDoElem));

  const showAssigneeChip =
    alwaysShowAssignee || shouldShowChip(ToDoElem.assignee);

  // Red only for overdue tasks that are not done; neutral otherwise
  const dateColor =
    !ToDoElem.done && isOverdue(ToDoElem.dueDate, ToDoElem.dueTime)
      ? "high"
      : "neutral";

  return (
    <li>
      <div className="layout-row">
        <IconButton
          onClick={() => onToggle(ToDoElem.id)}
          aria-label={
            ToDoElem.done ? "Mark task as undone" : "Mark task as done"
          }
          aria-pressed={ToDoElem.done}
          sx={{ color: "primary.main" }}
        >
          {ToDoElem.done ? <CheckBoxIcon /> : <CheckBoxOutlineBlankIcon />}
        </IconButton>

        <span
          className={`text-link ${ToDoElem.done ? "done" : ""}`}
          role="button"
          tabIndex={0}
          onClick={openDetails}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              openDetails();
            }
          }}
          aria-label={`Edit task: ${ToDoElem.taskName}`}
        >
          {ToDoElem.taskName}
        </span>

        <IconButton
          onClick={() => setShowWarning(true)}
          aria-label="Delete task"
          sx={{ color: "secondary.dark" }}
        >
          <DeleteOutlinedIcon />
        </IconButton>
      </div>

      <div
        className="layout-row-wrap layout-row-wrap--indented"
        onClick={openDetails}
      >
        {showDateChip && (
          <Chip label={formatDate(ToDoElem)} color={dateColor} />
        )}

        {!compact && shouldShowChip(ToDoElem.priority) && (
          <Chip
            label={ToDoElem.priority}
            color={getChipColor(ToDoElem.priority)}
          />
        )}

        {!compact && shouldShowChip(ToDoElem.difficulty) && (
          <Chip
            label={ToDoElem.difficulty}
            color={getChipColor(ToDoElem.difficulty)}
          />
        )}

        {showAssigneeChip && <UserChip username={ToDoElem.assignee} />}

        {ToDoElem.note && (
          <Chip
            label={<StickyNote2OutlinedIcon fontSize="small" />}
            color="neutral"
          />
        )}
      </div>

      {/* Show warning popup when delete button is clicked */}
      {showWarning && (
        <DeleteTaskPopup
          taskName={ToDoElem.taskName}
          onConfirm={() => onRemove(ToDoElem.id)}
          onClose={() => setShowWarning(false)}
        />
      )}
    </li>
  );
}