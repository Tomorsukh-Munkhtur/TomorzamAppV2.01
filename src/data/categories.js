// Content categories. `key` matches the `category` field on lessons/exams.
export const CATEGORIES = [
  {
    key: "order",
    label: "Тушаал",
    short: "Тушаал",
    icon: "📋",
    description: "Үйл ажиллагааны тушаал, удирдамжууд",
  },
  {
    key: "rule",
    label: "Дүрэм",
    short: "Дүрэм",
    icon: "📐",
    description: "Мөрдөх дүрэм, журмын суурь",
  },
  {
    key: "procedure",
    label: "Журам",
    short: "Журам",
    icon: "🛠️",
    description: "Гүйцэтгэх дараалал, ажиллагаа",
  },
  {
    key: "signal",
    label: "Дохиолол",
    short: "Дохиолол",
    icon: "🚦",
    description: "Дохиоллын журам, ашиглалт",
  },
];

export const DIFFICULTIES = [
  { key: "10", label: "10 асуулт", note: "Хурдан сорил", minutes: 8 },
  { key: "25", label: "25 асуулт", note: "Дунд түвшин", minutes: 18 },
  { key: "50", label: "50 асуулт", note: "Бүрэн шалгалт", minutes: 35 },
];

export function categoryByKey(key) {
  return CATEGORIES.find((c) => c.key === key) || null;
}
