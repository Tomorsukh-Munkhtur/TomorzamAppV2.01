import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { getItem, setItem } from "../data/local/storage";

const PROGRESS_KEY = "progress_v1";

const EMPTY = {
  readLessons: {}, // { [lessonId]: true }
  examResults: [], // [{ id, category, difficulty, score, total, at }]
  bestScores: {}, // { [`${category}:${difficulty}`]: { score, total } }
};

const ProgressContext = createContext(null);

export function ProgressProvider({ children }) {
  const [state, setState] = useState(EMPTY);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    let mounted = true;
    (async () => {
      const saved = await getItem(PROGRESS_KEY);
      if (mounted) {
        setState({ ...EMPTY, ...(saved || {}) });
        setHydrated(true);
      }
    })();
    return () => {
      mounted = false;
    };
  }, []);

  const persist = useCallback((next) => {
    setState(next);
    setItem(PROGRESS_KEY, next);
  }, []);

  const markLessonRead = useCallback(
    (lessonId) => {
      setState((prev) => {
        if (prev.readLessons[lessonId]) return prev;
        const next = {
          ...prev,
          readLessons: { ...prev.readLessons, [lessonId]: true },
        };
        setItem(PROGRESS_KEY, next);
        return next;
      });
    },
    []
  );

  const recordExam = useCallback(({ category, difficulty, score, total }) => {
    setState((prev) => {
      const key = `${category}:${difficulty}`;
      const prevBest = prev.bestScores[key];
      const isBetter = !prevBest || score / total > prevBest.score / prevBest.total;
      const next = {
        ...prev,
        examResults: [
          { id: `${key}:${prev.examResults.length}`, category, difficulty, score, total, at: Date.now() },
          ...prev.examResults,
        ].slice(0, 50),
        bestScores: isBetter ? { ...prev.bestScores, [key]: { score, total } } : prev.bestScores,
      };
      setItem(PROGRESS_KEY, next);
      return next;
    });
  }, []);

  const reset = useCallback(() => persist(EMPTY), [persist]);

  const stats = useMemo(() => {
    const lessonsRead = Object.keys(state.readLessons).length;
    const examsTaken = state.examResults.length;
    const avg =
      examsTaken === 0
        ? 0
        : Math.round(
            (state.examResults.reduce((s, r) => s + r.score / r.total, 0) / examsTaken) * 100
          );
    return { lessonsRead, examsTaken, avgPercent: avg };
  }, [state]);

  const value = useMemo(
    () => ({ ...state, hydrated, stats, markLessonRead, recordExam, reset }),
    [state, hydrated, stats, markLessonRead, recordExam, reset]
  );

  return <ProgressContext.Provider value={value}>{children}</ProgressContext.Provider>;
}

export function useProgress() {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error("useProgress must be used within ProgressProvider");
  return ctx;
}
