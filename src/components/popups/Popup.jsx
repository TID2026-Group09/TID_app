import { Dialog, DialogTitle, IconButton } from "@mui/material";
import CloseOutlinedIcon from "@mui/icons-material/CloseOutlined";

export default function Popup({
  title,
  onClose,
  role = "dialog",
  describedBy,
  children,
}) {
  return (
    <Dialog open onClose={onClose} role={role} aria-describedby={describedBy}>
      <IconButton
        onClick={onClose}
        aria-label="Close popup"
        className="popup-close"
      >
        <CloseOutlinedIcon />
      </IconButton>

      <DialogTitle>{title}</DialogTitle>

      {children}
    </Dialog>
  );
}
