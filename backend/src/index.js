import "dotenv/config";
import express from "express";
import cors from "cors";
import morgan from "morgan";
import { PrismaClient } from "@prisma/client";
import lessonsRouter from "./routes/lessons.js";
import examsRouter from "./routes/exams.js";
import categoriesRouter from "./routes/categories.js";
import mediaRouter from "./routes/media.js";
import authRouter from "./routes/auth.js";
import adminRouter from "./routes/admin.js";
import bcrypt from "bcryptjs";

const app = express();
const prisma = new PrismaClient();

app.use(cors());
app.use(express.json({ limit: "10mb" }));
app.use(morgan("dev"));

async function ensureDefaultAdmin() {
  const email = "admin";
  const password = "admin123";
  const existing = await prisma.user.findFirst({ where: { isAdmin: true } });
  if (existing) return;
  const passwordHash = await bcrypt.hash(password, 10);
  await prisma.user.create({
    data: { email, passwordHash, name: "Admin", isAdmin: true }
  });
}

app.get("/health", async (req, res) => {
  try {
    await prisma.$queryRaw`SELECT 1`;
    res.json({ ok: true });
  } catch (e) {
    res.status(500).json({ ok: false, error: "db_unreachable" });
  }
});

app.use("/api/categories", categoriesRouter(prisma));
app.use("/api/lessons", lessonsRouter(prisma));
app.use("/api/exams", examsRouter(prisma));
app.use("/api/media", mediaRouter(prisma));
app.use("/api/auth", authRouter(prisma));
app.use("/api/admin", adminRouter(prisma));

const port = process.env.PORT || 4000;
ensureDefaultAdmin()
  .catch((e) => {
    console.error("Failed to ensure default admin:", e.message);
  })
  .finally(() => {
    app.listen(port, () => {
      console.log(`API running on http://localhost:${port}`);
    });
  });
