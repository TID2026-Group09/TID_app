import { useState } from "react";
import { createToDo, createDummyListWithId } from "../services/toDoService";
import { useNavigate, useParams } from "react-router-dom";
import { TextField, Button, Tooltip } from "@mui/material";

export default function AddToDoForm({ onAdd }) {
  const navigate = useNavigate();
  const { listId } = useParams();
  const [inputValue, setInputValue] = useState("");
  const isEmpty = inputValue.trim().length === 0;

  // Handle submit manually
  function handleSubmit(e) {
    e.preventDefault();
    onAdd(inputValue);
    setInputValue("");
  }

  // Created a new task and let the user update the information
  async function onDetailedAdd() {
    const dummyList = createDummyListWithId(listId);
    const created = await createToDo(inputValue, dummyList);
    navigate(`/lists/${listId}/${created.id}`);
    setInputValue("");
  }

  return (
    <form onSubmit={handleSubmit}>
      <div className="layout-column">
        <TextField
          size="small"
          label={"Task Name"}
          placeholder={"Enter a task name..."}
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
        />
        <Tooltip title={isEmpty ? "Enter a task name first" : ""}>
          <div className="layout-row-wrap layout-equal-children">
            <Button type="submit" variant="contained" disabled={isEmpty}>
              Quick Add
            </Button>
            <Button
              type="button"
              onClick={onDetailedAdd}
              variant="outlined"
              disabled={isEmpty}
            >
              Detailed Add
            </Button>
          </div>
        </Tooltip>
      </div>
    </form>
  );
}
