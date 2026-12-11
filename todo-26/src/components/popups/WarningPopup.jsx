import { Button } from "@mui/material";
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
      <div className="layout-column">
        <div className="popup-message" id="warning-message">
          {message}
        </div>

        <div className="layout-row layout-equal-children">
          <Button variant="contained" onClick={onClose} autoFocus>
            Cancel
          </Button>

          <Button variant="soft" color="danger" onClick={handleConfirm}>
            Confirm
          </Button>
        </div>
      </div>
    </Popup>
  );
}
