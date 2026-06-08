import pkg from "@prisma/client";
const { PrismaClient } = pkg;
import path from "path";
import { fileURLToPath } from "url";
import fs from "fs";

const prisma = new PrismaClient();
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const readJson = (p) => JSON.parse(fs.readFileSync(p, "utf-8"));

async function main() {
  const lessonsPath = path.resolve(__dirname, "../../src/data/seed/lessons.json");
  const lessons = readJson(lessonsPath);

  // Categories based on existing app keys
  const categories = [
    { key: "order", label: "??????" },
    { key: "rule", label: "?????" },
    { key: "procedure", label: "?????" }
  ];

  await prisma.examQuestion.deleteMany();
  await prisma.exam.deleteMany();
  await prisma.lesson.deleteMany();
  await prisma.category.deleteMany();
  const categoryMap = {};
  for (const c of categories) {
    const created = await prisma.category.create({ data: c });
    categoryMap[c.key] = created.id;
  }

  for (const l of lessons) {
    const categoryId = categoryMap[l.category] || categoryMap.order;
    await prisma.lesson.create({
      data: {
        categoryId,
        title: l.title,
        summary: l.summary,
        body: l.body,
        videoUrl: l.videoHint || null
      }
    });
  }

  const questionPoolSize = 100;
  const difficultyCounts = [10, 25, 50];

  const buildQuestions = (label) =>
    Array.from({ length: questionPoolSize }, (_, i) => ({
      prompt: `${label} ?????? ${i + 1}`,
      choices: [
        `??? ??????? ${i + 1}`,
        `????? ???????? A`,
        `????? ???????? B`,
        `????? ???????? C`
      ],
      answerIndex: 0
    }));

  for (const c of categories) {
    const pool = buildQuestions(c.label);
    for (const count of difficultyCounts) {
      await prisma.exam.create({
        data: {
          categoryId: categoryMap[c.key],
          difficulty: String(count),
          questions: {
            create: pool.map((q) => ({
              prompt: q.prompt,
              choices: JSON.stringify(q.choices),
              answerIndex: q.answerIndex
            }))
          }
        }
      });
    }
  }
}

main()
  .then(() => {
    console.log("Seed completed");
  })
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
