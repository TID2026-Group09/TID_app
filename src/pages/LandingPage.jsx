import { useEffect, useState } from "react";

import { Typography } from "@mui/material";

import ListSummary from "../components/ListSummary.jsx";
import TextForm from "../components/TextForm.jsx";
import { getSharedListIds } from "../services/listMemberService.js";
import { createList, fetchLists } from "../services/toDoService.js";

export default function LandingPage() {
  const [lists, setLists] = useState(null);
  const [sharedListIds, setSharedListIds] = useState(new Set());

  // Load lists and shared list IDs to check which lists are shared using one request
  useEffect(() => {
    async function load() {
      const fetched = await fetchLists();
      const shared = await getSharedListIds(fetched.map((l) => l.id));
      setLists(fetched);
      setSharedListIds(shared);
    }
    load();
  }, []);

  async function handleAddList(name) {
    const created = await createList(name);
    setLists([...lists, created]);
  }

  if (!lists) {
    return <Typography>Loading...</Typography>;
  }

  return (
    <>
      <Typography variant="h1">My Lists</Typography>
      <div className="layout-column">
        <Typography variant="b1">
          Create lists and see your{" "}
          <strong className="text-emphasized">most important tasks</strong> for
          each list, based on their{" "}
          <strong className="text-emphasized">due date</strong>,{" "}
          <strong className="text-emphasized">priority</strong> and{" "}
          <strong className="text-emphasized">difficulty</strong>.
        </Typography>
        <TextForm
          onButtonClick={handleAddList}
          buttonText="Create List"
          label={"List Name"}
          placeholder="Enter a list name..."
          tooltipText="Enter a list name first"
        />

        {lists.length === 0 ? (
          <>
            <Typography>You do not currently have any lists.</Typography>

            <Typography>
              To add a task, you first need to create a list for it to belong
              to. Once you have created a list, you can keep it private or share
              it with other users.
            </Typography>
          </>
        ) : (
          <ul className="list-reset layout-column">
            {lists.map((list) => (
              <li key={list.id} className="surface">
                <ListSummary
                  key={list.id}
                  list={list}
                  isShared={sharedListIds?.has(list.id)}
                />
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
