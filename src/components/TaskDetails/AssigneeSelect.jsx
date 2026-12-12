import { MenuItem, TextField } from "@mui/material";

import { UNASSIGNED } from "../../constants/taskOptions.js";
import UserChip from "../UserChip.jsx";

export default function AssigneeSelect({
  label = "Assigned to",
  value, // a username, UNASSIGNED or ""
  onChange,
  usernames, // everyone who can be assigned (owner and members)
}) {
  return (
    <TextField
      select
      fullWidth
      label={label}
      // Fall back to "Unassigned" when no assignee is selected
      value={value || UNASSIGNED}
      onChange={(e) => onChange(e.target.value)}
      slotProps={{
        select: {
          // Display the selected assignee as a chip
          renderValue: (selected) => (
            <UserChip username={selected || UNASSIGNED} />
          ),
        },
      }}
    >
      {/* Default unassigned option */}
      <MenuItem value={UNASSIGNED}>
        <UserChip username={UNASSIGNED} />
      </MenuItem>

      {/* One option per user who can be assigned */}
      {usernames.map((username) => (
        <MenuItem key={username} value={username}>
          <UserChip username={username} />
        </MenuItem>
      ))}
    </TextField>
  );
}
