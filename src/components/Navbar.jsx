import { useLocation, useNavigate } from "react-router-dom";

import { Button } from "@mui/material";
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";

import UserIconName from "./UserIconName.jsx";

export default function Navbar({
  user,
  onLogout,
  popupOpen = false,
  closePopup,
}) {
  const navigate = useNavigate();
  const location = useLocation();

  const isLandingPage = location.pathname === "/";

  function handleBack() {
    // Close popup instead of navigating back
    if (popupOpen) {
      closePopup?.();
      return;
    }

    // Came from inside the app (e.g., from a list page): pop the task entry so the stack stays clean
    if (window.history.state?.idx > 0) {
      navigate(-1);
      return;
    }

    // If a state was passed to the location, navigate back to that state (e.g., from TaskDetailsPage).
    // Else, navigate to the root ("/") as a fallback.
    navigate(location.state?.from || "/", { replace: true });
  }

  return (
    <nav className="navbar">
      {user && (
        <>
          {isLandingPage ? (
            <div />
          ) : (
            <Button
              color="inherit"
              startIcon={<ArrowBackOutlinedIcon />}
              onClick={handleBack}
            >
              Back
            </Button>
          )}

          <UserIconName user={user} variant="h2" />

          <Button
            color="inherit"
            endIcon={<LogoutOutlinedIcon />}
            onClick={onLogout}
          >
            Logout
          </Button>
        </>
      )}
    </nav>
  );
}
