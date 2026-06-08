import { Router } from "express";
import { requireAuth, requireAdmin } from "../middleware/auth.js";

export default function examsRouter(prisma) {
  const router = Router();

  router.get("/", async (req, res) => {
    const { categoryId, difficulty } = req.query;
    const items = await prisma.exam.findMany({
      where: {
        categoryId: categoryId || undefined,
        difficulty: difficulty || undefined
      },
      orderBy: { createdAt: "desc" },
      include: { questions: true, category: true }
    });
    const mapped = items.map((e) => ({
      ...e,
      categoryKey: e.category?.key,
      questions: e.questions.map((q) => ({
        ...q,
        choices: JSON.parse(q.choices || "[]")
      }))
    }));
    res.json(mapped);
  });

  router.post("/", requireAuth, requireAdmin, async (req, res) => {
    const { categoryId, difficulty, questions } = req.body || {};
    if (!categoryId || !difficulty) return res.status(400).json({ error: "missing_fields" });
    const created = await prisma.exam.create({
      data: {
        categoryId,
        difficulty,
        questions: {
          create: (questions || []).map((q) => ({
            prompt: q.prompt,
            choices: JSON.stringify(q.choices || []),
            answerIndex: q.answerIndex
          }))
        }
      },
      include: { questions: true }
    });
    res.status(201).json(created);
  });

  router.put(":id", requireAuth, requireAdmin, async (req, res) => {
    const { categoryId, difficulty } = req.body || {};
    const updated = await prisma.exam.update({
      where: { id: req.params.id },
      data: { categoryId, difficulty }
    });
    res.json(updated);
  });

  router.delete(":id", requireAuth, requireAdmin, async (req, res) => {
    await prisma.exam.delete({ where: { id: req.params.id } });
    res.status(204).end();
  });

  return router;
}
