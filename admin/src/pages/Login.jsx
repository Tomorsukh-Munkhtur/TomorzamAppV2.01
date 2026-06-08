import React, { useState } from "react";
import { api } from "../api.js";

export default function Login({ onLoggedIn }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [status, setStatus] = useState(null);
  const [showBootstrap, setShowBootstrap] = useState(false);

  const login = async () => {
    setStatus("loading");
    try {
      const res = await api("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password })
      });
      onLoggedIn(res.token);
    } catch (e) {
      setStatus(e.message);
    }
  };

  const bootstrap = async () => {
    setStatus("loading");
    try {
      await api("/api/admin/bootstrap", {
        method: "POST",
        body: JSON.stringify({ email, password, name })
      });
      const res = await api("/api/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password })
      });
      onLoggedIn(res.token);
    } catch (e) {
      setStatus(e.message);
    }
  };

  return (
    <div className="auth">
      <div className="card">
        <h1>Админ нэвтрэх</h1>
        <label>Имэйл</label>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@site.mn" />
        <label>Нууц үг</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} />
        <button onClick={login}>Нэвтрэх</button>
        <button className="secondary" onClick={() => setShowBootstrap((v) => !v)}>
          Анхны админ үүсгэх
        </button>
        {showBootstrap && (
          <>
            <label>Нэр (заавал биш)</label>
            <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Admin" />
            <button onClick={bootstrap}>Bootstrap хийх</button>
          </>
        )}
        {status && <p className="status">{status}</p>}
      </div>
    </div>
  );
}
