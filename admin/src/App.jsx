import React, { useState } from "react";
import Login from "./pages/Login.jsx";
import Dashboard from "./pages/Dashboard.jsx";

export default function App() {
  const [token, setToken] = useState(null);

  return token ? (
    <Dashboard token={token} onLogout={() => setToken(null)} />
  ) : (
    <Login onLoggedIn={(t) => setToken(t)} />
  );
}
