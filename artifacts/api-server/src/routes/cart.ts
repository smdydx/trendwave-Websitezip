import { Router } from "express";
import { db } from "@workspace/db";
import { cartItemsTable, productsTable } from "@workspace/db";
import { eq, and } from "drizzle-orm";

const router = Router();

async function buildCartResponse(sessionId: string) {
  const items = await db
    .select({
      id: cartItemsTable.id,
      productId: cartItemsTable.productId,
      quantity: cartItemsTable.quantity,
      productName: productsTable.name,
      imageUrl: productsTable.imageUrl,
      price: productsTable.price,
    })
    .from(cartItemsTable)
    .leftJoin(productsTable, eq(cartItemsTable.productId, productsTable.id))
    .where(eq(cartItemsTable.sessionId, sessionId));

  const cartItems = items.map(i => ({
    id: i.id,
    productId: i.productId,
    productName: i.productName ?? "",
    imageUrl: i.imageUrl ?? "",
    price: parseFloat(i.price as unknown as string ?? "0"),
    quantity: i.quantity,
  }));

  const subtotal = cartItems.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const discount = 0;
  const total = subtotal - discount;

  return {
    sessionId,
    items: cartItems,
    subtotal: Math.round(subtotal * 100) / 100,
    discount,
    total: Math.round(total * 100) / 100,
    itemCount: cartItems.reduce((sum, i) => sum + i.quantity, 0),
  };
}

// GET /cart
router.get("/", async (req, res) => {
  try {
    const { sessionId } = req.query as { sessionId: string };
    if (!sessionId) {
      res.status(400).json({ error: "sessionId required" });
      return;
    }
    res.json(await buildCartResponse(sessionId));
  } catch (err) {
    req.log.error({ err }, "Error fetching cart");
    res.status(500).json({ error: "Internal server error" });
  }
});

// POST /cart (add item)
router.post("/", async (req, res) => {
  try {
    const { sessionId, productId, quantity } = req.body;
    if (!sessionId || !productId || !quantity) {
      res.status(400).json({ error: "sessionId, productId, and quantity are required" });
      return;
    }

    const existing = await db
      .select()
      .from(cartItemsTable)
      .where(and(eq(cartItemsTable.sessionId, sessionId), eq(cartItemsTable.productId, productId)))
      .limit(1);

    if (existing.length) {
      await db
        .update(cartItemsTable)
        .set({ quantity: existing[0].quantity + quantity })
        .where(eq(cartItemsTable.id, existing[0].id));
    } else {
      await db.insert(cartItemsTable).values({ sessionId, productId, quantity });
    }

    res.json(await buildCartResponse(sessionId));
  } catch (err) {
    req.log.error({ err }, "Error adding to cart");
    res.status(500).json({ error: "Internal server error" });
  }
});

// PATCH /cart/:itemId
router.patch("/:itemId", async (req, res) => {
  try {
    const itemId = parseInt(req.params.itemId);
    const { quantity } = req.body;

    const item = await db.select().from(cartItemsTable).where(eq(cartItemsTable.id, itemId)).limit(1);
    if (!item.length) {
      res.status(404).json({ error: "Cart item not found" });
      return;
    }

    if (quantity <= 0) {
      await db.delete(cartItemsTable).where(eq(cartItemsTable.id, itemId));
    } else {
      await db.update(cartItemsTable).set({ quantity }).where(eq(cartItemsTable.id, itemId));
    }

    res.json(await buildCartResponse(item[0].sessionId));
  } catch (err) {
    req.log.error({ err }, "Error updating cart item");
    res.status(500).json({ error: "Internal server error" });
  }
});

// DELETE /cart/:itemId
router.delete("/:itemId", async (req, res) => {
  try {
    const itemId = parseInt(req.params.itemId);
    const item = await db.select().from(cartItemsTable).where(eq(cartItemsTable.id, itemId)).limit(1);
    if (!item.length) {
      res.status(404).json({ error: "Cart item not found" });
      return;
    }

    const sessionId = item[0].sessionId;
    await db.delete(cartItemsTable).where(eq(cartItemsTable.id, itemId));
    res.json(await buildCartResponse(sessionId));
  } catch (err) {
    req.log.error({ err }, "Error removing cart item");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
