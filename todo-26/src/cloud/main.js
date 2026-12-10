// Limit user signup
Parse.Cloud.beforeSave(Parse.User, async (request) => {
  if (request.original) return; // only sign-ups, not profile changes

  request.object.set("signUpIp", request.ip);

  const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
  const recent = await new Parse.Query(Parse.User)
    .equalTo("signUpIp", request.ip)
    .greaterThan("createdAt", oneHourAgo)
    .count({ useMasterKey: true });

  if (recent >= 5) {
    throw new Parse.Error(Parse.Error.VALIDATION_ERROR, "Too many new accounts from this network. Try again later.");
  }
});

// Task: name check + limit per list
Parse.Cloud.beforeSave("ToDoItem", async (request) => {
  const name = request.object.get("taskName");

  if (!name || name.trim().length === 0) {
    throw new Parse.Error(Parse.Error.VALIDATION_ERROR, "The task name cannot be empty.");
  }

  if (request.original) return; // an edit, not a new task

  const count = await new Parse.Query("ToDoItem")
    .equalTo("list", request.object.get("list"))
    .count({ useMasterKey: true });

  if (count >= 500) {
    throw new Parse.Error(Parse.Error.VALIDATION_ERROR, "A list can hold at most 500 tasks.");
  }
});

// List: name check + limit per user
Parse.Cloud.beforeSave("List", async (request) => {
  const name = request.object.get("listName");

  if (!name || name.trim().length === 0) {
    throw new Parse.Error(Parse.Error.VALIDATION_ERROR, "The list name cannot be empty.");
  }

  if (request.original) return; // an edit, not a new list

  const count = await new Parse.Query("List")
    .equalTo("owner", request.object.get("owner"))
    .count({ useMasterKey: true });

  if (count >= 100) {
    throw new Parse.Error(Parse.Error.VALIDATION_ERROR, "A user can have at most 100 lists.");
  }
});

// Only the owner can delete a list (the ACL gives members write access too)
Parse.Cloud.beforeDelete("List", async (request) => {
  // Permission check: only the owner can delete a list
  if (!request.master) {
    const owner = request.object.get("owner");
    if (!request.user || !owner || owner.id !== request.user.id) {
      throw new Parse.Error(Parse.Error.OPERATION_FORBIDDEN, "Only the owner can delete a list.");
    }
  }

  // Remove the list's tasks and membership rows
  const todos = await new Parse.Query("ToDoItem")
    .equalTo("list", request.object)
    .limit(1000)
    .find({ useMasterKey: true });
  const members = await new Parse.Query("ListMember")
    .equalTo("list", request.object)
    .limit(1000)
    .find({ useMasterKey: true });

  await Parse.Object.destroyAll([...todos, ...members], { useMasterKey: true });
});

// The owner cannot be added as a list member, since they already have access
Parse.Cloud.beforeSave("ListMember", async (request) => {
  if (request.original) return;

  const list = await request.object.get("list").fetch({ useMasterKey: true });
  if (request.object.get("user")?.id === list.get("owner")?.id) {
    throw new Parse.Error(Parse.Error.VALIDATION_ERROR, "The owner already has access to this list.");
  }
});