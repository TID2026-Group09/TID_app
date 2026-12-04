import { Chip, Typography } from "@mui/material";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import NoAccountsOutlinedIcon from "@mui/icons-material/NoAccountsOutlined";

export default function UserChip({ user, username }) {
  // Get username from the prop, user getter, or user property
  const name = username ?? user?.get?.("username") ?? user?.username;
  const isUnassigned = !name || name === "Unassigned";
  const Icon = isUnassigned
    ? NoAccountsOutlinedIcon
    : AccountCircleOutlinedIcon;

  return (
    <Chip
      color="neutral"
      label={
        <span className="layout-row">
          <Icon sx={{ fontSize: 20 }} />
          <Typography variant="chip">
            {isUnassigned ? "Unassigned" : name}
          </Typography>
        </span>
      }
    />
  );
}
