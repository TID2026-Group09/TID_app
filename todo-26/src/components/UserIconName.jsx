import { Typography } from "@mui/material";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";

export default function UserIconName({ user, username, variant }) {
  // Get username from the prop, user getter, or user property
  const name = username ?? user?.get?.("username") ?? user?.username;

  return (
    <span className="layout-row">
      <AccountCircleOutlinedIcon />
      <Typography variant={variant}>{name}</Typography>
    </span>
  );
}
