import { useState } from "react";

import { Button, TextField, Tooltip } from "@mui/material";

export default function TextForm({
  onButtonClick,
  buttonText,
  label,
  placeholder,
  tooltipText = "Enter a value first",
}) {
  const [inputValue, setInputValue] = useState("");
  const isEmpty = inputValue.trim().length === 0;

  // Handle submit manually
  function handleSubmit(e) {
    e.preventDefault();
    onButtonClick(inputValue);
    setInputValue("");
  }

  return (
    <form className="layout-row layout-fill-first" onSubmit={handleSubmit}>
      <TextField
        size="small"
        label={label}
        placeholder={placeholder}
        value={inputValue}
        onChange={(e) => setInputValue(e.target.value)}
      />

      <Tooltip title={isEmpty ? tooltipText : ""}>
        <div>
          <Button type="submit" variant="contained" disabled={isEmpty}>
            {buttonText}
          </Button>
        </div>
      </Tooltip>
    </form>
  );
}
