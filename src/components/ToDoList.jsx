import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  Typography,
  Accordion,
  AccordionSummary,
  AccordionDetails,
} from "@mui/material";
import ExpandMoreIcon from "@mui/icons-material/ExpandMore";
import AddToDoForm from "./AddToDoForm.jsx";
import ToDoItem from "./ToDoItem.jsx";
import ListActions from "./ListActions.jsx";
import { deleteList } from "../services/toDoService.js";
import { useTasks } from "../hooks/useTasks.js";
import {
  prioritizeTasks,
  sortDoneDateDescending,
} from "../utils/sortingUtil.js";
import { leaveList } from "../services/listMemberService.js";

export default function ToDoList({ list }) {
  const navigate = useNavigate();
  const { tasks, loading, error, addTask, toggleTask, removeTask, loadTasks } =
    useTasks(list);
  const [completedExpanded, setCompletedExpanded] = useState(false);

  const completedToDos = sortDoneDateDescending(
    tasks.filter((elem) => elem.done),
  );

  const prioritizedTasks = [...tasks].sort(prioritizeTasks);

  async function handleDeleteList(list) {
    await deleteList(list);
    navigate("/");
  }

  // Passed to WarningPopup as a prop and used to leave a list
  async function handleLeaveList() {
    await leaveList(list);
    navigate("/");
  }

  return (
    <div>
      <Typography variant="h1">{list.get("listName")}</Typography>
      <div className="layout-column">
        <div className="surface">
          <Typography variant="h2">Add New Task</Typography>
          <AddToDoForm onAdd={addTask} label={"Task Name"} />
        </div>

        <div className="surface">
          <Typography variant="h2">Tasks to Do</Typography>
          {loading ? (
            <Typography>Loading...</Typography>
          ) : error ? (
            <Typography color="error">{error}</Typography>
          ) : prioritizedTasks.filter((elem) => elem.done === false).length ===
            0 ? (
            <Typography>No tasks here. Enjoy your day!</Typography>
          ) : (
            <ul className="list-reset layout-column">
              {prioritizedTasks
                .filter((elem) => elem.done === false)
                .map((elem) => (
                  <ToDoItem
                    key={elem.id}
                    ToDoElem={elem}
                    onToggle={toggleTask}
                    onRemove={removeTask}
                  />
                ))}
            </ul>
          )}
        </div>

        <Accordion
          expanded={completedExpanded}
          onChange={(_, isExpanded) => setCompletedExpanded(isExpanded)}
        >
          <AccordionSummary
            expandIcon={<ExpandMoreIcon />}
            aria-controls="completed-tasks-content"
            id="completed-tasks-header"
          >
            <Typography variant="h2">
              Completed Tasks
              {!completedExpanded && ` (${completedToDos.length})`}
            </Typography>
          </AccordionSummary>

          <AccordionDetails id="completed-tasks-content">
            {completedToDos.length === 0 ? (
              <Typography>No tasks have been completed yet.</Typography>
            ) : (
              <ul className="list-reset layout-column" style={{ opacity: 0.5 }}>
                {completedToDos.map((elem) => (
                  <ToDoItem
                    key={elem.id}
                    ToDoElem={elem}
                    onToggle={toggleTask}
                    onRemove={removeTask}
                  />
                ))}
              </ul>
            )}
          </AccordionDetails>
        </Accordion>

        <ListActions
          list={list}
          toDoList={tasks}
          handleDeleteList={handleDeleteList}
          handleLeaveList={handleLeaveList}
          handleRemoveAccess={loadTasks}
        />
      </div>
    </div>
  );
}