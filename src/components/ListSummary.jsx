import { Link } from "react-router-dom";
import { Typography, Tooltip } from "@mui/material";
import ToDoItem from "./ToDoItem.jsx";
import { UNASSIGNED } from "../constants/taskOptions.js";
import { useTasks } from "../hooks/useTasks.js";
import { prioritizeTasks } from "../utils/sortingUtil.js";
import { getCurrentUser } from "../services/authService.js";
import GroupOutlinedIcon from "@mui/icons-material/GroupOutlined";

export default function ListSummary({ list }) {
  const { tasks, loading, error, toggleTask, removeTask } = useTasks(list);

  // Shared if the list's ACL has more than one permission entry,
  // i.e., at least one user besides the owner has access to it
  // (permissionsById maps each user's ID to their permissions;
  // ?. and ?? {} prevent errors if ACL is missing/undefined)
  const isShared = Object.keys(list.getACL()?.permissionsById ?? {}).length > 1;

  // Filter and sort tasks to only have active tasks that are either
  // assigned to the current user or not assigned
  const noActiveTasks =
    tasks.filter((elem) => elem.done === false).length === 0;

  const relevantTasks = [...tasks]
    .filter(
      (elem) =>
        elem.done == false &&
        (elem.assignee === getCurrentUser().get("username") ||
          elem.assignee === UNASSIGNED),
    )
    .sort(prioritizeTasks);

  // Filter tasks with and without dueDate after priority
  const tasksWithDate = [...relevantTasks].filter((elem) => elem.dueDate);
  const tasksWithoutDate = [...relevantTasks].filter((elem) => !elem.dueDate);

  const tasksPerList = 1;

  const visibleTasks = [
    ...tasksWithDate.slice(0, tasksPerList),
    ...tasksWithoutDate.slice(0, tasksPerList),
  ];

  return (
    <div>
      <Typography
        variant="h2"
        component={Link}
        to={`/lists/${list.id}`}
        className="text-link layout-row layout-between"
        aria-label={
          isShared ? `${list.get("listName")} (Shared list)` : undefined
        }
      >
        {list.get("listName")}
        {isShared && (
          <Tooltip title="Shared list">
            <GroupOutlinedIcon aria-hidden="true" />
          </Tooltip>
        )}
      </Typography>

      <div className="layout-column">
        {loading ? (
          <Typography>Loading...</Typography>
        ) : error ? (
          <Typography color="error">{error}</Typography>
        ) : noActiveTasks ? (
          <Typography>There are no active tasks on this list.</Typography>
        ) : relevantTasks.length === 0 ? (
          <>
            <Typography>
              No tasks are unassigned or assigned to you on this list.
            </Typography>
            <Typography>
              There are{" "}
              <strong className="text-emphasized">
                {tasks.filter((elem) => !elem.done).length} active task(s)
              </strong>{" "}
              assigned to other people.
            </Typography>
          </>
        ) : (
          <ul className="list-reset layout-column">
            {visibleTasks.map((task) => (
              <ToDoItem
                key={task.id}
                ToDoElem={task}
                onToggle={toggleTask}
                onRemove={removeTask}
                listId={list.id}
                compact
                alwaysShowAssignee
              />
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
