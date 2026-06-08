# Tomorzam Сургалт

Сургалт + шалгалтын мобайл апп. **React Native (Expo) + Supabase**.

- 📴 **Офлайнд ажиллана** — суурь контент апп дотор багтсан, кэшлэнэ.
- 🔓 **Бүртгэлгүй** — ороод шууд ашиглана.
- 📊 **Прогресс утсанд хадгалагдана** — унших төлөв, шалгалтын дүн.

## Ажиллуулах

```bash
npm install
npm start          # дараа нь Expo Go-оор QR уншуулна, эсвэл a/i дарж эмулятор
```

Supabase тохируулаагүй ч апп бүрэн ажиллана (суурь контентоор).

## Архитектур

```
src/
├── theme/          — дизайн систем (өнгө, фонт, зай)
├── config/env.js   — Supabase тохиргоо
├── lib/supabase.js — Supabase клиент (тохируулаагүй бол null)
├── data/
│   ├── categories.js     — ангилал, түвшин
│   ├── seed/content.js   — офлайн суурь контент
│   └── local/storage.js  — AsyncStorage wrapper
├── services/contentRepository.js — offline-first (seed → cache → Supabase)
├── context/
│   ├── ContentContext.js   — контент ачаалал
│   └── ProgressContext.js  — локал прогресс (нэвтрэлтгүй)
├── components/ui/  — Button, Card, Badge, ProgressBar, StatCard...
├── navigation/     — Tabs (Нүүр/Хичээл/Шалгалт/Прогресс) + Root stack
└── screens/        — Home, Lessons, LessonDetail, Exams, ExamPlay, ExamResult, Progress, Settings
```

## Supabase холбох (заавал биш)

1. [supabase.com](https://supabase.com) дээр төсөл үүсгэ.
2. **Settings → API**-аас URL ба anon key-г аваад `.env` дотор тавь:
   ```
   EXPO_PUBLIC_SUPABASE_URL=...
   EXPO_PUBLIC_SUPABASE_ANON_KEY=...
   ```
3. **SQL Editor**-т дараах хүснэгтийг үүсгэ:

```sql
create table lessons (
  id text primary key,
  category text not null,           -- 'order' | 'rule' | 'procedure'
  title text not null,
  summary text,
  body text,
  read_minutes int default 4
);

create table exams (
  id text primary key,
  category text not null,
  difficulty text not null,         -- '10' | '25' | '50'
  title text,
  questions jsonb not null          -- [{prompt, choices:[...], answerIndex, explanation}]
);

-- Контентыг нийтэд унших эрх (бичих эрхгүй)
alter table lessons enable row level security;
alter table exams enable row level security;
create policy "public read lessons" on lessons for select using (true);
create policy "public read exams" on exams for select using (true);
```

Холбосны дараа Тохиргоо → «Контент шинэчлэх» дарж онлайн контентыг татна.
Контентыг **Supabase-ийн Table Editor**-оос шууд нэмж/засна — тусдаа admin панел шаардлагагүй.
