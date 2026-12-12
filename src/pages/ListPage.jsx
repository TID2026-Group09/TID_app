import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

import { ArrowBackOutlined } from "@mui/icons-material";
import { Typography } from "@mui/material";

import ToDoList from "../components/ToDoList.jsx";
import { fetchListById } from "../services/toDoService.js";

export default function ListPage() {
  const { listId } = useParams();
  const [list, setList] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function load() {
      try {
        setList(await fetchListById(listId));
      } catch (error) {
        setError("This list does not exist, or you do not have access to it.");
      }
    }

    load();
  }, [listId]);

  if (error) {
    return (
      <div className="layout-column">
        <Typography color="error">{error}</Typography>
        <Typography component={Link} to="/" className="text-link">
          <ArrowBackOutlined />
          Back to all lists
        </Typography>
      </div>
    );
  }

  if (!list) {
    return <Typography>Loading...</Typography>;
  }

  return <ToDoList key={list.id} list={list} />;
}
