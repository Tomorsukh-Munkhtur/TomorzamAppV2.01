import { Router } from "express";
import bcrypt from "bcryptjs";
import { requireAuth, requireAdmin } from "../middleware/auth.js";

export default function adminRouter(prisma) {
  const router = Router();

  // Create admin user (protected)
  router.post("/users", requireAuth, requireAdmin, async (req, res) => {
    const { email, password, name } = req.body || {};
    if (!email || !password) return res.status(400).json({ error: "email_password_required" });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.upsert({
      where: { email },
      update: { name: name || undefined, isAdmin: true, passwordHash },
      create: { email, name: name || null, isAdmin: true, passwordHash }
    });

    res.status(201).json(user);
  });

  // Bootstrap admin (only if no admin exists)
  router.post("/bootstrap", async (req, res) => {
    const { email, password, name } = req.body || {};
    if (!email || !password) return res.status(400).json({ error: "email_password_required" });

    const adminExists = await prisma.user.findFirst({ where: { isAdmin: true } });
    if (adminExists) return res.status(403).json({ error: "admin_exists" });

    const passwordHash = await bcrypt.hash(password, 10);
    const user = await prisma.user.create({
      data: { email, name: name || null, isAdmin: true, passwordHash }
    });

    res.status(201).json(user);
  });

  return router;
}
