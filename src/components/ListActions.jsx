import { useState } from "react";
import { getCurrentUser } from "../services/authService.js";
import { Button, Typography } from "@mui/material";
import SharePopup from "./popups/SharePopup.jsx";
import WarningPopup from "./popups/WarningPopup.jsx";

export default function ListActions({ list, toDoList, handleDeleteList, handleLeaveList, handleRemoveAccess }) {
  const [showSharing, setShowSharing] = useState(false);
  const [leavePopup, setLeavePopup] = useState(false);
  const [deleteListPopup, setDeleteListPopup] = useState(false);

  const isOwner =
      list.get("owner").get("username") === getCurrentUser().get("username");

  return (
    <>
      <div className="layout-row-wrap layout-equal-children">
        <Button variant="contained" onClick={() => setShowSharing(true)}>
          Share List
        </Button>
        {isOwner ? (
          <Button
            variant="outlined"
            color="danger"
            onClick={() => setDeleteListPopup(true)}
          >
            Delete List
          </Button>
        ) : (
          <Button
            variant="outlined"
            color="danger"
            onClick={() => setLeavePopup(true)}
          >
            Leave List
          </Button>
        )}
      </div>

      {/* Show sharing component when share button is clicked */}
      {showSharing && (
        <SharePopup
          list={list}
          todos={toDoList}
          onRemoveAccess={handleRemoveAccess}
          onClose={() => setShowSharing(false)}
        />
      )}
      {/* Show leave list warning popup when leave button is clicked */}
      {leavePopup && (
        <WarningPopup
          message={
            <div className="layout-column">
              <Typography>
                Are you sure you want to{" "}
                <strong className="text-emphasized">
                  leave the "{list.get("listName")}" list
                </strong>
                ?
              </Typography>
              <Typography>
                You have{" "}
                <strong className="text-emphasized">
                  {
                    toDoList.filter(
                      (todo) =>
                        todo.assignee === getCurrentUser().get("username") &&
                        !todo.done,
                    ).length
                  }{" "}
                  unfinished task(s){" "}
                </strong>
                which will become unassigned.
              </Typography>
            </div>
          }
          onConfirm={handleLeaveList}
          onClose={() => setLeavePopup(false)}
        />
      )}
      {/* Show delete list warning popup when delete button is clicked */}
      {deleteListPopup && (
        <WarningPopup
          message={
            <div className="layout-column">
              <Typography>
                Are you sure you want to{" "}
                <strong className="text-emphasized">
                  delete the "{list.get("listName")}" list
                </strong>
                ?
              </Typography>
              <Typography>
                It has{" "}
                <strong className="text-emphasized">
                  {toDoList.filter((todo) => todo.done === false).length}{" "}
                  unfinished task(s){" "}
                </strong>
                and will be deleted for everyone with access to the list.
              </Typography>
            </div>
          }
          onConfirm={() => handleDeleteList(list)}
          onClose={() => setDeleteListPopup(false)}
        />
      )}
    </>
  );
}
