import { useId } from "react";
import { Typography, IconButton, Dialog } from "@mui/material";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";

export default function Popup({
  title,
  onClose,
  role = "dialog",
  describedBy,
  children,
}) {
  // Generate a unique ID for the title to associate it with the dialog for accessibility
  const titleId = useId();

  return (
    <Dialog
      open
      onClose={onClose}
      role={role}
      aria-labelledby={titleId}
      aria-describedby={describedBy}
      slotProps={{
        paper: {
          sx: {
            background: "none",
            boxShadow: "none",
            overflow: "visible",
          },
        },
      }}
    >
      <div className="popup">
        <IconButton
          onClick={onClose}
          aria-label="Close popup"
          className="close-popup-button"
        >
          <CloseOutlinedIcon />
        </IconButton>

        <Typography variant="h2" id={titleId}>
          {title}
        </Typography>

        {children}
      </div>
    </Dialog>
  );
}
