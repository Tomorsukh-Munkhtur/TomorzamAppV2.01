import { Router } from "express";
import { requireAuth, requireAdmin } from "../middleware/auth.js";

export default function lessonsRouter(prisma) {
  const router = Router();

  router.get("/", async (req, res) => {
    const { categoryId } = req.query;
    const items = await prisma.lesson.findMany({
      where: {
        categoryId: categoryId || undefined
      },
      orderBy: { createdAt: "desc" },
      include: { category: true }
    });
    const mapped = items.map((l) => ({
      ...l,
      categoryKey: l.category?.key
    }));
    res.json(mapped);
  });

  router.get(":id", async (req, res) => {
    const item = await prisma.lesson.findUnique({
      where: { id: req.params.id },
      include: { category: true }
    });
    if (!item) return res.status(404).json({ error: "not_found" });
    res.json({ ...item, categoryKey: item.category?.key });
  });

  router.post("/", requireAuth, requireAdmin, async (req, res) => {
    const { categoryId, title, summary, body, videoUrl, imageUrl } = req.body || {};
    if (!categoryId || !title) return res.status(400).json({ error: "missing_fields" });
    const created = await prisma.lesson.create({
      data: { categoryId, title, summary, body, videoUrl, imageUrl }
    });
    res.status(201).json(created);
  });

  router.put(":id", requireAuth, requireAdmin, async (req, res) => {
    const { categoryId, title, summary, body, videoUrl, imageUrl } = req.body || {};
    const updated = await prisma.lesson.update({
      where: { id: req.params.id },
      data: { categoryId, title, summary, body, videoUrl, imageUrl }
    });
    res.json(updated);
  });

  router.delete(":id", requireAuth, requireAdmin, async (req, res) => {
    await prisma.lesson.delete({ where: { id: req.params.id } });
    res.status(204).end();
  });

  return router;
}
