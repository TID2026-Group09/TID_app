import { Chip, Typography } from "@mui/material";
import AccountCircleOutlinedIcon from "@mui/icons-material/AccountCircleOutlined";
import NoAccountsOutlinedIcon from "@mui/icons-material/NoAccountsOutlined";

import { UNASSIGNED } from "../constants/taskOptions.js";

export default function UserChip({ user, username }) {
  // Get username from the prop, user getter, or user property
  const name = username ?? user?.get?.("username") ?? user?.username;
  const isUnassigned = !name || name === UNASSIGNED;
  const Icon = isUnassigned
    ? NoAccountsOutlinedIcon
    : AccountCircleOutlinedIcon;

  return (
    <Chip
      color="neutral"
      label={
        <span className="layout-row">
          <Icon fontSize="small" />
          <Typography variant="chip">
            {isUnassigned ? UNASSIGNED : name}
          </Typography>
        </span>
      }
    />
  );
}
