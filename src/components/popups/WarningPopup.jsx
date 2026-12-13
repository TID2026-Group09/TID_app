import { Button, DialogActions } from "@mui/material";

import Popup from "./Popup.jsx";

export default function WarningPopup({ message, onConfirm, onClose }) {
  // Confirm the action and close the popup
  const handleConfirm = () => {
    onConfirm();
    onClose();
  };

  return (
    <Popup
      title="This Action Cannot Be Undone!"
      onClose={onClose}
      role="alertdialog"
      describedBy="warning-message"
    >
      <div id="warning-message">{message}</div>

      <DialogActions>
        <Button variant="contained" onClick={onClose}>
          {/* <Button variant="contained" onClick={onClose} autoFocus> */}
          Cancel
        </Button>

        <Button variant="soft" color="danger" onClick={handleConfirm}>
          Confirm
        </Button>
      </DialogActions>
    </Popup>
  );
}
