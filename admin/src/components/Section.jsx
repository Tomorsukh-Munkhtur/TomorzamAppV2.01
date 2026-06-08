import React, { useEffect, useMemo, useState } from "react";
import { api } from "../api.js";

const endpoints = {
  categories: "/api/categories",
  lessons: "/api/lessons",
  exams: "/api/exams",
  media: "/api/media"
};

export default function Section({ tab, token }) {
  const [items, setItems] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState({});

  const isLessons = tab === "lessons";
  const isExams = tab === "exams";

  const resetForm = () => {
    setEditingId(null);
    setForm({});
  };

  const loadLists = async () => {
    if (!isLessons && !isExams) return;
    const c = await api("/api/categories");
    setCategories(c);
  };

  useEffect(() => {
    let mounted = true;
    const load = async () => {
      try {
        setLoading(true);
        const data = await api(endpoints[tab]);
        if (mounted) setItems(data);
        if (mounted) setError(null);
        if (mounted) await loadLists();
      } catch (e) {
        if (mounted) setError(e.message);
      } finally {
        if (mounted) setLoading(false);
      }
    };
    load();
    return () => {
      mounted = false;
    };
  }, [tab]);

  const handleCreate = async () => {
    try {
      setError(null);
      const body = buildPayload(form, tab);
      const created = await api(endpoints[tab], {
        method: "POST",
        body: JSON.stringify(body),
        token
      });
      setItems([created, ...items]);
      resetForm();
    } catch (e) {
      setError(e.message);
    }
  };

  const handleUpdate = async () => {
    try {
      setError(null);
      const body = buildPayload(form, tab);
      const updated = await api(`${endpoints[tab]}/${editingId}`, {
        method: "PUT",
        body: JSON.stringify(body),
        token
      });
      setItems(items.map((i) => (i.id === updated.id ? updated : i)));
      resetForm();
    } catch (e) {
      setError(e.message);
    }
  };

  const handleDelete = async (id) => {
    try {
      setError(null);
      await api(`${endpoints[tab]}/${id}`, { method: "DELETE", token });
      setItems(items.filter((i) => i.id !== id));
    } catch (e) {
      setError(e.message);
    }
  };

  const startEdit = (item) => {
    setEditingId(item.id);
    setForm(fromItem(item, tab));
  };

  const title = useMemo(() => {
    if (tab === "categories") return "Категори";
    if (tab === "lessons") return "Хичээл";
    if (tab === "exams") return "Шалгалт";
    if (tab === "media") return "Медиа";
    return tab;
  }, [tab]);

  return (
    <div>
      <h2>{title}</h2>
      {error && <div className="error">{error}</div>}

      <div className="form">
        <FormFields tab={tab} form={form} setForm={setForm} categories={categories} />
        <div className="form-actions">
          {editingId ? (
            <>
              <button onClick={handleUpdate}>Хадгалах</button>
              <button className="secondary" onClick={resetForm}>Болих</button>
            </>
          ) : (
            <button onClick={handleCreate}>Нэмэх</button>
          )}
        </div>
      </div>

      {loading ? <div className="hint">Ачааллаж байна...</div> : null}

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Нэр/Гарчиг</th>
            <th>Тайлбар</th>
            <th>Үйлдэл</th>
          </tr>
        </thead>
        <tbody>
          {items.map((i) => (
            <tr key={i.id}>
              <td>{i.id}</td>
              <td>{i.name || i.title || i.label || i.type}</td>
              <td>{i.description || i.summary || i.url || ""}</td>
              <td>
                <button className="link" onClick={() => startEdit(i)}>Засах</button>
                <button className="link danger" onClick={() => handleDelete(i.id)}>Устгах</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function FormFields({ tab, form, setForm, categories }) {
  const set = (k, v) => setForm((p) => ({ ...p, [k]: v }));

  if (tab === "categories") {
    return (
      <>
        <label>Key</label>
        <input value={form.key || ""} onChange={(e) => set("key", e.target.value)} />
        <label>Label</label>
        <input value={form.label || ""} onChange={(e) => set("label", e.target.value)} />
      </>
    );
  }

  if (tab === "lessons") {
    return (
      <>
        <label>Категори</label>
        <select value={form.categoryId || ""} onChange={(e) => set("categoryId", e.target.value)}>
          <option value="">Сонгох</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.label}</option>
          ))}
        </select>
        <label>Гарчиг</label>
        <input value={form.title || ""} onChange={(e) => set("title", e.target.value)} />
        <label>Товч</label>
        <input value={form.summary || ""} onChange={(e) => set("summary", e.target.value)} />
        <label>Текст</label>
        <textarea value={form.body || ""} onChange={(e) => set("body", e.target.value)} />
        <label>Видео URL</label>
        <input value={form.videoUrl || ""} onChange={(e) => set("videoUrl", e.target.value)} />
        <label>Зураг URL</label>
        <input value={form.imageUrl || ""} onChange={(e) => set("imageUrl", e.target.value)} />
      </>
    );
  }

  if (tab === "exams") {
    return (
      <>
        <label>Категори</label>
        <select value={form.categoryId || ""} onChange={(e) => set("categoryId", e.target.value)}>
          <option value="">Сонгох</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>{c.label}</option>
          ))}
        </select>
        <label>Асуултын тоо</label>
        <input value={form.difficulty || ""} onChange={(e) => set("difficulty", e.target.value)} placeholder="10/25/50" />
        <label>Асуултууд (JSON)</label>
        <textarea
          value={form.questions || ""}
          onChange={(e) => set("questions", e.target.value)}
          placeholder='[{"prompt":"...","choices":["a","b"],"answerIndex":0}]'
        />
      </>
    );
  }

  if (tab === "media") {
    return (
      <>
        <label>Төрөл</label>
        <input value={form.type || ""} onChange={(e) => set("type", e.target.value)} placeholder="image/video" />
        <label>URL</label>
        <input value={form.url || ""} onChange={(e) => set("url", e.target.value)} />
        <label>Гарчиг</label>
        <input value={form.title || ""} onChange={(e) => set("title", e.target.value)} />
      </>
    );
  }

  return null;
}

function buildPayload(form, tab) {
  if (tab === "exams") {
    let questions = [];
    if (form.questions) {
      try {
        questions = JSON.parse(form.questions);
      } catch {
        throw new Error("questions_json_invalid");
      }
    }
    return {
      categoryId: form.categoryId,
      difficulty: form.difficulty,
      questions
    };
  }
  if (tab === "lessons") {
    return {
      categoryId: form.categoryId,
      title: form.title,
      summary: form.summary,
      body: form.body,
      videoUrl: form.videoUrl,
      imageUrl: form.imageUrl
    };
  }
  if (tab === "categories") {
    return { key: form.key, label: form.label };
  }
  if (tab === "media") {
    return { type: form.type, url: form.url, title: form.title };
  }
  return form;
}

function fromItem(item, tab) {
  if (tab === "exams") {
    return {
      categoryId: item.categoryId,
      difficulty: item.difficulty,
      questions: JSON.stringify(item.questions || [], null, 2)
    };
  }
  if (tab === "lessons") {
    return {
      categoryId: item.categoryId,
      title: item.title,
      summary: item.summary,
      body: item.body,
      videoUrl: item.videoUrl,
      imageUrl: item.imageUrl
    };
  }
  if (tab === "categories") return { key: item.key, label: item.label };
  if (tab === "media") return { type: item.type, url: item.url, title: item.title };
  return item;
}
