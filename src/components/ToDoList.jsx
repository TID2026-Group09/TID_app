import { useState, useEffect } from "react";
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
import {
  fetchToDos,
  createToDo,
  setToDoDone,
  deleteToDo,
  deleteList,
} from "../services/toDoService.js";
import {
  prioritizeTasks,
  sortDoneDateDescending,
} from "../utils/sortingUtil.js";
import { leaveList } from "../services/listMemberService.js";

export default function ToDoList({ list }) {
  const navigate = useNavigate();
  const [toDoList, setToDoList] = useState([]);
  const [completedExpanded, setCompletedExpanded] = useState(false);

  const completedToDos = sortDoneDateDescending(
    toDoList.filter((elem) => elem.done),
  );

  const prioritizedTasks = [...toDoList].sort(prioritizeTasks);

  // Will run when the component is mounted because of []
  useEffect(() => {
    async function load() {
      setToDoList(await fetchToDos(list));
    }
    load();

    //const interval = setInterval(load, 5000);
    //return () => clearInterval(interval);
  }, []);

  // Passed on to ToDoForm as a prop and used by it to add new tasks
  async function handleAdd(newToDo) {
    const created = await createToDo(newToDo, list);
    setToDoList([...toDoList, created]);
  }

  // Used when checking or unchecking tasks (also updates the doneDate)
  async function handleToggle(id) {
    const toDo = toDoList.find((t) => t.id === id);
    const updated = await setToDoDone(id, !toDo.done);
    setToDoList((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updated } : t)),
    );
  }

  async function handleDeleteList(list) {
    await deleteList(list);
    navigate("/");
  }

  // Passed to ToDoItem as a prop and used when deleting tasks
  async function handleRemove(idToDelete) {
    await deleteToDo(idToDelete);
    setToDoList(toDoList.filter((t) => t.id !== idToDelete));
  }

  // Passed to WarningPopup as a prop and used to leave a list
  async function handleLeaveList() {
    await leaveList(list);
    setLeavePopup(false);
    navigate("/");
  }

  // Passed to SharePopup as a prop and used to update the list of tasks after a user is removed
  async function handleRemoveAccess() {
    setToDoList(await fetchToDos(list));
  }

  return (
    <div>
      <Typography variant="h1">{list.get("listName")}</Typography>
      <div className="layout-column">
        <div className="surface">
          <Typography variant="h2">Add New Task</Typography>
          <AddToDoForm onAdd={handleAdd} label={"Task Name"} />
        </div>

        <div className="surface">
          <Typography variant="h2">Tasks to Do</Typography>
          {prioritizedTasks.filter((elem) => elem.done === false).length ===
          0 ? (
            <Typography>No tasks yet. Enjoy your day!</Typography>
          ) : (
            <ul className="list-reset layout-column">
              {prioritizedTasks
                .filter((elem) => elem.done === false)
                .map((elem) => (
                  <ToDoItem
                    key={elem.id}
                    ToDoElem={elem}
                    onToggle={handleToggle}
                    onRemove={handleRemove}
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
                    onToggle={handleToggle}
                    onRemove={handleRemove}
                  />
                ))}
              </ul>
            )}
          </AccordionDetails>
        </Accordion>
        <ListActions
          list={list}
          toDoList={toDoList}
          handleDeleteList={handleDeleteList}
          handleLeaveList={handleLeaveList}
          handleRemoveAccess={handleRemoveAccess}
        />
      
      </div>
    </div>
  );
}
