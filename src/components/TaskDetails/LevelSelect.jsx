import { Chip, MenuItem, TextField } from "@mui/material";

import { getChipColor } from "../../utils/chipUtils.js";

export default function LevelSelect({ label, value, onChange, options }) {
  return (
    <TextField
      select
      fullWidth
      label={label}
      value={value}
      onChange={(e) => onChange(e.target.value)}
      slotProps={{
        select: {
          // Display the selected option as a color-coded chip
          renderValue: (value) => (
            <Chip label={value} color={getChipColor(value)} />
          ),
        },
      }}
    >
      {/* Render each option as a color-coded chip */}
      {options.map((option) => (
        <MenuItem key={option} value={option}>
          <Chip label={option} color={getChipColor(option)} />
        </MenuItem>
      ))}
    </TextField>
  );
}
