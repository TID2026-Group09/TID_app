import { useState } from "react";

import { Typography } from "@mui/material";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import CheckBoxIcon from "@mui/icons-material/CheckBox";

import { logIn, signUp } from "../services/authService.js";

export default function AuthPage({ onAuthenticated }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  async function handleSignUp(e) {
    e.preventDefault();
    setError("");
    try {
      onAuthenticated(await signUp(username, password));
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleLogIn(e) {
    e.preventDefault();
    setError("");
    try {
      onAuthenticated(await logIn(username, password));
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="login-page">
      <Typography variant="h1" className="login-heading">
        <CheckBoxIcon className="login-heading-icon" />
        ToDoRo
      </Typography>
      <form onSubmit={handleLogIn}>
        <div className="layout-column">
          {error && <Typography color="error">{error}</Typography>}

          <TextField
            label="Username"
            placeholder="Enter a username..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <TextField
            label="Password"
            placeholder="Enter a password..."
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />

          <div className="layout-row layout-equal-children">
            <Button type="submit" variant="contained">
              Log In
            </Button>
            <Button type="button" variant="contained" onClick={handleSignUp}>
              Sign Up
            </Button>
          </div>
        </div>
      </form>
    </div>
  );
}
