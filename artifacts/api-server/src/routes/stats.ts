import { Router } from "express";
import { db } from "@workspace/db";
import { productsTable, categoriesTable } from "@workspace/db";
import { eq, count, sql } from "drizzle-orm";

const router = Router();

// GET /stats/summary
router.get("/summary", async (req, res) => {
  try {
    const [{ totalProducts }] = await db.select({ totalProducts: count() }).from(productsTable);
    const [{ totalCategories }] = await db.select({ totalCategories: count() }).from(categoriesTable);
    const [{ activeDeals }] = await db
      .select({ activeDeals: count() })
      .from(productsTable)
      .where(sql`${productsTable.discount} IS NOT NULL AND ${productsTable.discount} > 0`);
    const [{ newArrivals }] = await db
      .select({ newArrivals: count() })
      .from(productsTable)
      .where(eq(productsTable.isNew, true));

    res.json({ totalProducts, totalCategories, activeDeals, newArrivals });
  } catch (err) {
    req.log.error({ err }, "Error fetching stats");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
