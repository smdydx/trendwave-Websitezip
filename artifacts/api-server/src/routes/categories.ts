import { Router } from "express";
import { db } from "@workspace/db";
import { categoriesTable } from "@workspace/db";

const router = Router();

// GET /categories
router.get("/", async (req, res) => {
  try {
    const rows = await db.select().from(categoriesTable);
    res.json(rows);
  } catch (err) {
    req.log.error({ err }, "Error fetching categories");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
