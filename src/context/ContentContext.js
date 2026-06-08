import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { loadLessons, loadExams } from "../services/contentRepository";

const ContentContext = createContext(null);

export function ContentProvider({ children }) {
  const [lessons, setLessons] = useState([]);
  const [exams, setExams] = useState([]);
  const [loading, setLoading] = useState(true);
  const [source, setSource] = useState("seed");

  const refresh = useCallback(async () => {
    setLoading(true);
    const [l, e] = await Promise.all([loadLessons(), loadExams()]);
    setLessons(l.data);
    setExams(e.data);
    setSource(l.source === "remote" || e.source === "remote" ? "remote" : l.source);
    setLoading(false);
  }, []);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const value = useMemo(
    () => ({ lessons, exams, loading, source, refresh }),
    [lessons, exams, loading, source, refresh]
  );

  return <ContentContext.Provider value={value}>{children}</ContentContext.Provider>;
}

export function useContent() {
  const ctx = useContext(ContentContext);
  if (!ctx) throw new Error("useContent must be used within ContentProvider");
  return ctx;
}

// Convenience selectors
export function useLessons(category) {
  const { lessons, loading } = useContent();
  const filtered = useMemo(() => {
    const key = (category || "all").toLowerCase();
    if (key === "all") return lessons;
    return lessons.filter((l) => (l.category || "").toLowerCase() === key);
  }, [lessons, category]);
  return { lessons: filtered, loading };
}

export function useLesson(id) {
  const { lessons } = useContent();
  return useMemo(() => lessons.find((l) => l.id === id) || null, [lessons, id]);
}

// Returns the question list for a given category + difficulty.
export function useExamQuestions(category, difficulty) {
  const { exams } = useContent();
  return useMemo(() => {
    if (!difficulty) return [];
    const key = (category || "all").toLowerCase();
    const exam = exams.find((e) => {
      if (String(e.difficulty) !== String(difficulty)) return false;
      if (key === "all") return true;
      return (e.category || "").toLowerCase() === key;
    });
    if (!exam) return [];
    const count = parseInt(difficulty, 10);
    return Number.isFinite(count) ? exam.questions.slice(0, count) : exam.questions;
  }, [exams, category, difficulty]);
}
