import { Router } from "express";
import { db } from "@workspace/db";
import { ordersTable, orderItemsTable, cartItemsTable, productsTable } from "@workspace/db";
import { eq } from "drizzle-orm";

const router = Router();

// POST /orders
router.post("/", async (req, res) => {
  try {
    const { sessionId, name, email, address, city, pincode, phone } = req.body;
    if (!sessionId || !name || !email || !address) {
      res.status(400).json({ error: "sessionId, name, email, and address are required" });
      return;
    }

    const cartItems = await db
      .select({
        id: cartItemsTable.id,
        productId: cartItemsTable.productId,
        quantity: cartItemsTable.quantity,
        price: productsTable.price,
        productName: productsTable.name,
        imageUrl: productsTable.imageUrl,
      })
      .from(cartItemsTable)
      .leftJoin(productsTable, eq(cartItemsTable.productId, productsTable.id))
      .where(eq(cartItemsTable.sessionId, sessionId));

    if (!cartItems.length) {
      res.status(400).json({ error: "Cart is empty" });
      return;
    }

    const total = cartItems.reduce((sum, i) => sum + parseFloat(i.price as unknown as string) * i.quantity, 0);

    const [order] = await db.insert(ordersTable).values({
      sessionId,
      status: "placed",
      total: total.toFixed(2),
      name,
      email,
      address,
      city,
      pincode,
      phone,
    }).returning();

    await db.insert(orderItemsTable).values(
      cartItems.map(i => ({
        orderId: order.id,
        productId: i.productId!,
        quantity: i.quantity,
        price: i.price as unknown as string,
      }))
    );

    await db.delete(cartItemsTable).where(eq(cartItemsTable.sessionId, sessionId));

    res.status(201).json({
      id: order.id,
      sessionId: order.sessionId,
      status: order.status,
      total: parseFloat(order.total as unknown as string),
      createdAt: order.createdAt?.toISOString() ?? new Date().toISOString(),
      items: cartItems.map(i => ({
        id: i.id,
        productId: i.productId,
        productName: i.productName ?? "",
        imageUrl: i.imageUrl ?? "",
        price: parseFloat(i.price as unknown as string),
        quantity: i.quantity,
      })),
    });
  } catch (err) {
    req.log.error({ err }, "Error creating order");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
