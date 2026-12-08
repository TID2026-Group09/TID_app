import { useState, useEffect } from "react";
import { Typography } from "@mui/material";
import TextForm from "../components/TextForm.jsx";
import { fetchLists, createList } from "../services/toDoService.js";
import ListSummary from "../components/ListSummary.jsx";

export default function LandingPage() {
  const [lists, setLists] = useState(null);

  useEffect(() => {
    async function load() {
      setLists(await fetchLists());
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
                <ListSummary key={list.id} list={list} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
