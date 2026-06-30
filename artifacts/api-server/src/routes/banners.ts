import { Router } from "express";
import { db } from "@workspace/db";
import { bannersTable } from "@workspace/db";

const router = Router();

// GET /banners
router.get("/", async (req, res) => {
  try {
    const rows = await db.select().from(bannersTable);
    res.json(rows);
  } catch (err) {
    req.log.error({ err }, "Error fetching banners");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
