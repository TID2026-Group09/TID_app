import { useState } from "react";
import { useNavigate, useParams, useLocation } from "react-router-dom";
import WarningPopup from "./WarningPopup";
import { Typography, IconButton, Chip } from "@mui/material";
import UserIcon from "./UserIcon";
import { isOverdue, formatDate } from "../services/dateService";
import { getChipColor, shouldShowChip } from "../utils/chipUtils";
import CheckBoxIcon from "@mui/icons-material/CheckBox";
import CheckBoxOutlineBlankIcon from "@mui/icons-material/CheckBoxOutlineBlank";
import DeleteOutlinedIcon from "@mui/icons-material/DeleteOutlined";
import StickyNote2OutlinedIcon from '@mui/icons-material/StickyNote2Outlined';

export default function ToDoItem({ ToDoElem, onToggle, onRemove }) {
  const [showWarning, setShowWarning] = useState(false);
  const navigate = useNavigate();
  const { listId } = useParams();
  const { pathname } = useLocation();

  function openDetails() {
    // Replace history so TaskDetailsPage is excluded from Back navigation,
    // and pass the origin route so Save, Delete, and Navbar Back know where to return
    navigate(`/lists/${listId}/${ToDoElem.id}`, {
      replace: true,
      state: { from: pathname },
    });
  }

  return (
    <li>
      <div className="layout-row">
        <IconButton
          onClick={() => onToggle(ToDoElem.id)}
          aria-label={
            ToDoElem.done ? "Mark task as undone" : "Mark task as done"
          }
          aria-pressed={ToDoElem.done}
          sx={{ color: "primary.dark" }}
        >
          {ToDoElem.done ? <CheckBoxIcon /> : <CheckBoxOutlineBlankIcon />}
        </IconButton>

        <span
          className={ToDoElem.done ? "done" : ""}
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
        {shouldShowChip(formatDate(ToDoElem)) && (
          <Chip
            label={formatDate(ToDoElem)}
            // Red for overdue, incomplete tasks; neutral otherwise
            color={
              !ToDoElem.done && isOverdue(ToDoElem.dueDate, ToDoElem.dueTime)
                ? "high"
                : "neutral"
            }
          />
        )}

        {shouldShowChip(ToDoElem.priority) && (
          <Chip
            label={ToDoElem.priority}
            color={getChipColor(ToDoElem.priority)}
          />
        )}

        {shouldShowChip(ToDoElem.difficulty) && (
          <Chip
            label={ToDoElem.difficulty}
            color={getChipColor(ToDoElem.difficulty)}
          />
        )}

        {shouldShowChip(ToDoElem.assignee) && (
          <Chip
            label={<UserIcon username={ToDoElem.assignee} />}
            color="neutral"
          />
        )}
        
        {ToDoElem.note && <Chip label={<StickyNote2OutlinedIcon fontSize="small"/>} color="neutral" />}
      </div>

      {/* Show warning popup when delete button is clicked */}
      {showWarning && (
        <WarningPopup
          message={
            <div className="layout-column">
              <Typography>
                Are you sure that you want to{" "}
                <strong className="text-emphasized">
                  permanently delete the "{ToDoElem.taskName}" task
                </strong>
                ?
              </Typography>
              <Typography>
                Once deleted, the task cannot be restored.
              </Typography>
            </div>
          }
          onConfirm={() => onRemove(ToDoElem.id)}
          onClose={() => setShowWarning(false)}
        />
      )}
    </li>
  );
}
