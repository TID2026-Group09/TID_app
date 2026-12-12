import { Typography } from "@mui/material";

import WarningPopup from "./WarningPopup.jsx";

export default function DeleteTaskPopup({ taskName, onConfirm, onClose }) {
  return (
    <WarningPopup
      message={
        <div className="layout-column">
          <Typography>
            Are you sure that you want to{" "}
            <strong className="text-emphasized">
              permanently delete the "{taskName}" task
            </strong>
            ?
          </Typography>
          <Typography>Once deleted, the task cannot be restored.</Typography>
        </div>
      }
      onConfirm={onConfirm}
      onClose={onClose}
    />
  );
}
