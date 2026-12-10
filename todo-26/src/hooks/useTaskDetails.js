// hooks/useTaskDetails.js
import { useEffect, useState } from "react";
import {
  fetchToDoById,
  fetchListById,
  createDummyListWithId,
} from "../services/toDoService.js";
import { getListMembers } from "../services/listMemberService.js";

// Loads a task with its list and members, and holds the editable form values
export function useTaskDetails(listId, todoId) {
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);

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
      setLoadError(null);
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
          setLoadError("This task is not found, or you do not have access to it.");
      } finally {
        if (!cancelled) setLoading(false);
      }
    }

    load();
    return () => {
      cancelled = true;
    };
  }, [listId, todoId]);

  return {
    loading,
    loadError,
    list,
    members,
    originalDueDate,
    values: { taskName, dueDate, dueTime, priority, difficulty, assignee, note },
    setters: {
      setTaskName,
      setDueDate,
      setDueTime,
      setPriority,
      setDifficulty,
      setAssignee,
      setNote,
    },
  };
}