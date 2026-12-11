import Parse from "./parse.js";
import {
  NO_PRIORITY,
  NO_DIFFICULTY,
  UNASSIGNED,
} from "../constants/taskOptions.js";
import { getSharedListIds } from "./listMemberService.js";

const ToDoItem = Parse.Object.extend("ToDoItem");
const List = Parse.Object.extend("List");

// Converts a Parse object to a plain JS object.
// Pointers need to fetch their related class before they can proceed.
function toPlainTask(parseObject) {
  const list = parseObject.get("list");

  return {
    id: parseObject.id,
    createdAt: parseObject.createdAt,
    taskName: parseObject.get("taskName"),
    done: parseObject.get("done"),
    doneDate: parseObject.get("doneDate"),
    dueDate: parseObject.get("dueDate"),
    dueTime: parseObject.get("dueTime"),
    priority: parseObject.get("priority") || NO_PRIORITY,
    difficulty: parseObject.get("difficulty") || NO_DIFFICULTY,
    assignee: parseObject.get("assignee") || UNASSIGNED,
    note: parseObject.get("note"),
    list: list ? list.id : null,
  };
}

// Converts a Parse list to a plain JS object.
function toPlainList(list) {
  const owner = list.get("owner");

  return {
    id: list.id,
    listName: list.get("listName"),
    owner: { id: owner.id, username: owner.get("username") },
  };
}

// For when the whole list isn't needed
export function createDummyListWithId(listId) {
  return List.createWithoutData(listId);
}

// Creates a new list for the current user
export async function createList(title) {
  const currentUser = Parse.User.current();

  const list = new List();

  list.set("listName", title);
  list.set("owner", currentUser);

  list.setACL(new Parse.ACL(currentUser));

  return toPlainList(await list.save());
}

// Memberships of and to dos on the list are autumatically deleted on the server with a beforeDelete trigger
export async function deleteList(listId) {
  await List.createWithoutData(listId).destroy();
}

// Fetch all lists for the current user (based on ACL)
export async function fetchLists() {
  const query = new Parse.Query(List);
  query.include("owner");
  query.ascending("listName");
  return (await query.find()).map(toPlainList);
}

// Fetch a specific list for the current user (the user must have ACL)
export async function fetchListById(listId) {
  const query = new Parse.Query(List);
  query.include("owner");
  return toPlainList(await query.get(listId));
}

// Fetch a specific task
export async function fetchToDoById(todoId) {
  const query = new Parse.Query(ToDoItem);
  return toPlainTask(await query.get(todoId));
}

// Fetches all active (undone) tasks for the currently logged in user
export async function fetchToDos(listId) {
  const query = new Parse.Query(ToDoItem);
  query.equalTo("list", List.createWithoutData(listId));
  query.ascending("createdAt");

  const results = await query.find();
  return results.map(toPlainTask);
}

// Checks if a state of a task/item is empty and unsets it
function setOrUnset(item, field, value) {
  if (value === undefined || value == null || value === "") {
    item.unset(field);
  } else {
    item.set(field, value);
  }
}

//
function applyDetails(item, details = {}) {
  const { taskName, dueDate, dueTime, priority, difficulty, assignee, note } =
    details;

  if (taskName !== undefined) {
    item.set("taskName", taskName.trim());
  }

  // Due date and time (a time without a date is not allowed)
  if (dueDate !== undefined) {
    setOrUnset(item, "dueDate", dueDate);
    if (!dueDate) item.unset("dueTime");
  }
  if (dueTime !== undefined && dueDate !== "") {
    setOrUnset(item, "dueTime", dueTime);
  }

  // "No Priority" and "No Difficulty" is stored as the default options
  if (priority !== undefined) {
    item.set("priority", priority || NO_PRIORITY);
  }
  if (difficulty !== undefined) {
    item.set("difficulty", difficulty || NO_DIFFICULTY);
  }

  // Unassinged = no value in the database in case of username "Unassigned"
  if (assignee !== undefined) {
    setOrUnset(item, "assignee", assignee === UNASSIGNED ? "" : assignee);
  }

  setOrUnset(item, "note", note);
}

// Creates a new task for the current user
export async function createToDo(taskName, listId, details = {}) {
  const list = await new Parse.Query(List).get(listId);
  const item = new ToDoItem();

  item.set("taskName", taskName);
  item.set("done", false);
  item.set("list", list);
  item.set("priority", NO_PRIORITY);
  item.set("difficulty", NO_DIFFICULTY);

  applyDetails(item, { ...details, taskName });

  const acl = list.getACL();
  item.setACL(acl);
  return toPlainTask(await item.save());
}

// Update the details of an existing to-do
export async function updateToDo(id, details) {
  const item = ToDoItem.createWithoutData(id);
  applyDetails(item, details);
  return toPlainTask(await item.save());
}

// Updates the "done" status of a task with a given id
export async function setToDoDone(id, done) {
  const item = ToDoItem.createWithoutData(id);
  item.set("done", done);
  item.set("doneDate", done ? new Date() : null);

  return toPlainTask(await item.save());
}

// Deletes a task with a given id
export async function deleteToDo(id) {
  const item = ToDoItem.createWithoutData(id);
  await item.destroy();
}
