import { Router } from "express";
import { requireAuth, requireAdmin } from "../middleware/auth.js";

export default function categoriesRouter(prisma) {
  const router = Router();

  router.get("/", async (req, res) => {
    const items = await prisma.category.findMany({ orderBy: { createdAt: "desc" } });
    res.json(items);
  });

  router.post("/", requireAuth, requireAdmin, async (req, res) => {
    const { key, label } = req.body || {};
    if (!key || !label) return res.status(400).json({ error: "key_label_required" });
    const created = await prisma.category.create({ data: { key, label } });
    res.status(201).json(created);
  });

  router.put(":id", requireAuth, requireAdmin, async (req, res) => {
    const { id } = req.params;
    const { key, label } = req.body || {};
    const updated = await prisma.category.update({ where: { id }, data: { key, label } });
    res.json(updated);
  });

  router.delete(":id", requireAuth, requireAdmin, async (req, res) => {
    const { id } = req.params;
    await prisma.category.delete({ where: { id } });
    res.status(204).end();
  });

  return router;
}
