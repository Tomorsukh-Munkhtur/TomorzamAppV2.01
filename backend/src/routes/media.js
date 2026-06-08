import { Router } from "express";
import { requireAuth, requireAdmin } from "../middleware/auth.js";

export default function mediaRouter(prisma) {
  const router = Router();

  router.get("/", async (req, res) => {
    const items = await prisma.media.findMany({ orderBy: { createdAt: "desc" } });
    res.json(items);
  });

  router.post("/", requireAuth, requireAdmin, async (req, res) => {
    const { type, url, title } = req.body || {};
    if (!type || !url) return res.status(400).json({ error: "missing_fields" });
    const created = await prisma.media.create({ data: { type, url, title } });
    res.status(201).json(created);
  });

  router.delete(":id", requireAuth, requireAdmin, async (req, res) => {
    await prisma.media.delete({ where: { id: req.params.id } });
    res.status(204).end();
  });

  return router;
}
