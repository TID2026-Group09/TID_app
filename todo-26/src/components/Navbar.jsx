import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "@mui/material";
import ArrowBackOutlinedIcon from "@mui/icons-material/ArrowBackOutlined";
import LogoutOutlinedIcon from "@mui/icons-material/LogoutOutlined";
import UserIconName from "./UserIconName";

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

    // Go back to the previous page passed in router state (instead of browser history)
    if (location.state?.from) {
      navigate(location.state.from, { replace: true });
      return;
    }

    // Otherwise step back within the app, or fall back to landing page on direct visits
    if (window.history.state?.idx > 0) {
      navigate(-1);
    } else {
      navigate("/", { replace: true });
    }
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
