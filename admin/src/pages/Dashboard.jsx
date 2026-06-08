import React, { useState } from "react";
import Section from "../components/Section.jsx";

const TABS = [
  { key: "categories", label: "Категори" },
  { key: "lessons", label: "Хичээл" },
  { key: "exams", label: "Шалгалт" },
  { key: "media", label: "Медиа" }
];

export default function Dashboard({ token, onLogout }) {
  const [tab, setTab] = useState("categories");

  return (
    <div className="layout">
      <aside className="sidebar">
        <div className="brand">Tomorzam Admin</div>
        {TABS.map((t) => (
          <button
            key={t.key}
            className={tab === t.key ? "tab active" : "tab"}
            onClick={() => setTab(t.key)}
          >
            {t.label}
          </button>
        ))}
        <button className="logout" onClick={onLogout}>Гарах</button>
      </aside>
      <main className="content">
        <Section tab={tab} token={token} />
      </main>
    </div>
  );
}
