import { useState } from "react";
import { api } from "./api.js";

export default function Login({ onLoggedIn }) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    setBusy(true);
    setError("");
    try {
      await api("/api/auth/login", { method: "POST", body: { password } });
      setPassword("");
      onLoggedIn();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="admin admin-login">
      <form className="admin-card admin-login__card" onSubmit={submit}>
        <h1 className="admin-title">Portfolio admin</h1>
        <label className="admin-field">
          <span className="admin-field__label">Password</span>
          <input
            type="password"
            autoComplete="current-password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            autoFocus
          />
        </label>
        {error ? (
          <p className="admin-error" role="alert">
            {error}
          </p>
        ) : null}
        <button type="submit" className="admin-btn admin-btn--primary" disabled={busy || !password}>
          {busy ? "Checking..." : "Log in"}
        </button>
      </form>
    </main>
  );
}
