import { useState, useEffect } from "react";
import {
  fetchToDos,
  createToDo,
  setToDoDone,
  deleteToDo,
} from "../services/toDoService.js";

export function useTasks(list) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch all the to dos for the list (used on mount and by reload)
  async function loadTasks() {
    setError(null);
    try {
      setTasks(await fetchToDos(list.id));
    } catch (err) {
      setError("Could not load the tasks for this list.");
    }
    setLoading(false);
  }

  useEffect(() => {
    loadTasks();
    //const interval = setInterval(loadTasks, 5000);
    //return () => clearInterval(interval);
  }, [list.id]);

  // Used when adding a task
  async function addTask(newToDo) {
    const created = await createToDo(newToDo, list.id);
    setTasks((prev) => [...prev, created]);
  }

  // Used when checking or unchecking tasks (also updates the doneDate)
  async function toggleTask(id) {
    const toDo = tasks.find((t) => t.id === id);
    const updated = await setToDoDone(id, !toDo.done);
    setTasks((prev) =>
      prev.map((t) => (t.id === id ? { ...t, ...updated } : t)),
    );
  }

  // Used when deleting tasks
  async function removeTask(idToDelete) {
    await deleteToDo(idToDelete);
    setTasks((prev) => prev.filter((t) => t.id !== idToDelete));
  }

  return { tasks, loading, error, addTask, toggleTask, removeTask, loadTasks };
}