import { supabase, isSupabaseConfigured } from "../lib/supabase";
import { getItem, setItem } from "../data/local/storage";
import { SEED_LESSONS, SEED_EXAMS } from "../data/seed/content";

const CACHE = {
  lessons: "cache_lessons_v2",
  exams: "cache_exams_v2",
};

// Offline-first loader.
// Priority: bundled seed (instant) → cache → remote (Supabase, if configured).
// Always resolves with usable data and never throws.

async function loadResource({ table, cacheKey, seed, mapRow }) {
  // 1. Start from cache if present, else bundled seed.
  let data = (await getItem(cacheKey)) || seed;
  let source = (await getItem(cacheKey)) ? "cache" : "seed";

  // 2. Try to refresh from Supabase in the background path.
  if (isSupabaseConfigured && supabase) {
    try {
      const { data: rows, error } = await supabase.from(table).select("*");
      if (!error && Array.isArray(rows) && rows.length) {
        data = rows.map(mapRow);
        source = "remote";
        await setItem(cacheKey, data);
      }
    } catch {
      // network error → keep cache/seed
    }
  }

  return { data, source };
}

export async function loadLessons() {
  return loadResource({
    table: "lessons",
    cacheKey: CACHE.lessons,
    seed: SEED_LESSONS,
    mapRow: (r) => ({
      id: r.id,
      category: r.category ?? r.category_key ?? "order",
      title: r.title,
      summary: r.summary,
      body: r.body,
      readMinutes: r.read_minutes ?? r.readMinutes ?? 4,
    }),
  });
}

export async function loadExams() {
  return loadResource({
    table: "exams",
    cacheKey: CACHE.exams,
    seed: SEED_EXAMS,
    mapRow: (r) => ({
      id: r.id,
      category: r.category ?? r.category_key ?? "order",
      difficulty: String(r.difficulty),
      title: r.title,
      questions:
        typeof r.questions === "string"
          ? JSON.parse(r.questions || "[]")
          : r.questions || [],
    }),
  });
}
