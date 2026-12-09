import { createFileRoute } from "@tanstack/react-router";
import { useCallback, useEffect, useState } from "react";
import { api } from "../components/admin/api.js";
import Dashboard from "../components/admin/dashboard.jsx";
import Login from "../components/admin/login.jsx";
import "../components/admin/admin.css";

export const Route = createFileRoute("/admin")({
  component: AdminPage,
});

function useNoIndex() {
  useEffect(() => {
    const meta = document.createElement("meta");
    meta.name = "robots";
    meta.content = "noindex, nofollow";
    document.head.appendChild(meta);
    const previousTitle = document.title;
    document.title = "Admin";
    return () => {
      meta.remove();
      document.title = previousTitle;
    };
  }, []);
}

function AdminPage() {
  useNoIndex();
  const [status, setStatus] = useState("checking"); // checking | in | out

  useEffect(() => {
    api("/api/auth/me")
      .then(({ authenticated }) => setStatus(authenticated ? "in" : "out"))
      .catch(() => setStatus("out"));
  }, []);

  const loggedOut = useCallback(() => setStatus("out"), []);

  if (status === "checking") return <main className="admin" aria-busy="true" />;
  if (status === "out") return <Login onLoggedIn={() => setStatus("in")} />;
  return <Dashboard onLoggedOut={loggedOut} />;
}
