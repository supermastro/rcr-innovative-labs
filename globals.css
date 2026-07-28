"use client";

import { useState } from "react";

export default function AdminLoginForm() {
  const [message, setMessage] = useState("");
  async function login(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setMessage("Verifica in corso…");
    const response = await fetch("/api/admin/login", { method: "POST", body: new FormData(event.currentTarget) });
    const result = await response.json() as { error?: string };
    if (!response.ok) {
      setMessage(result.error ?? "Accesso non riuscito.");
      return;
    }
    window.location.href = "/admin";
  }
  return <form className="admin-login-form" onSubmit={login}>
    <label>Nome utente<input name="username" autoComplete="username" required /></label>
    <label>Password<input name="password" type="password" autoComplete="current-password" required /></label>
    <button className="button primary" type="submit">Entra nell’area Admin</button>
    {message && <p className="admin-message" role="status">{message}</p>}
  </form>;
}
