import { Router } from "express";
import { db } from "@workspace/db";
import {
  productsTable,
  categoriesTable,
} from "@workspace/db";
import { eq, and, gte, lte, like, desc, asc } from "drizzle-orm";

const router = Router();

// GET /products
router.get("/", async (req, res) => {
  try {
    const { categoryId, search, minPrice, maxPrice, sortBy, limit = "20", offset = "0" } = req.query as Record<string, string>;

    const parsedCategoryId = categoryId && categoryId !== "null" && categoryId !== "undefined" ? parseInt(categoryId) : null;
    const cleanSearch = search && search !== "null" && search !== "undefined" ? search.trim() : null;
    const limitNum = Math.max(1, Math.min(100, parseInt(limit) || 20));
    const offsetNum = Math.max(0, parseInt(offset) || 0);

    const rows = await db
      .select({
        id: productsTable.id,
        name: productsTable.name,
        description: productsTable.description,
        price: productsTable.price,
        originalPrice: productsTable.originalPrice,
        discount: productsTable.discount,
        imageUrl: productsTable.imageUrl,
        rating: productsTable.rating,
        reviewCount: productsTable.reviewCount,
        categoryId: productsTable.categoryId,
        categoryName: categoriesTable.name,
        brand: productsTable.brand,
        tags: productsTable.tags,
        isFeatured: productsTable.isFeatured,
        isNew: productsTable.isNew,
        inStock: productsTable.inStock,
        createdAt: productsTable.createdAt,
      })
      .from(productsTable)
      .leftJoin(categoriesTable, eq(productsTable.categoryId, categoriesTable.id))
      .where(
        and(
          parsedCategoryId ? eq(productsTable.categoryId, parsedCategoryId) : undefined,
          cleanSearch ? like(productsTable.name, `%${cleanSearch}%`) : undefined,
          minPrice && minPrice !== "null" ? gte(productsTable.price, minPrice) : undefined,
          maxPrice && maxPrice !== "null" ? lte(productsTable.price, maxPrice) : undefined,
        )
      )
      .orderBy(
        sortBy === "price_asc" ? asc(productsTable.price) :
        sortBy === "price_desc" ? desc(productsTable.price) :
        sortBy === "rating" ? desc(productsTable.rating) :
        desc(productsTable.createdAt)
      )
      .limit(limitNum)
      .offset(offsetNum);

    res.json(rows.map(r => ({
      ...r,
      price: parseFloat(r.price as unknown as string),
      originalPrice: r.originalPrice ? parseFloat(r.originalPrice as unknown as string) : null,
      rating: r.rating ? parseFloat(r.rating as unknown as string) : null,
    })));
  } catch (err) {
    req.log.error({ err }, "Error fetching products");
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET /products/featured
router.get("/featured", async (req, res) => {
  try {
    const rows = await db
      .select({
        id: productsTable.id,
        name: productsTable.name,
        description: productsTable.description,
        price: productsTable.price,
        originalPrice: productsTable.originalPrice,
        discount: productsTable.discount,
        imageUrl: productsTable.imageUrl,
        rating: productsTable.rating,
        reviewCount: productsTable.reviewCount,
        categoryId: productsTable.categoryId,
        categoryName: categoriesTable.name,
        brand: productsTable.brand,
        tags: productsTable.tags,
        isFeatured: productsTable.isFeatured,
        isNew: productsTable.isNew,
        inStock: productsTable.inStock,
        createdAt: productsTable.createdAt,
      })
      .from(productsTable)
      .leftJoin(categoriesTable, eq(productsTable.categoryId, categoriesTable.id))
      .where(eq(productsTable.isFeatured, true))
      .limit(12);

    res.json(rows.map(r => ({
      ...r,
      price: parseFloat(r.price as unknown as string),
      originalPrice: r.originalPrice ? parseFloat(r.originalPrice as unknown as string) : null,
      rating: r.rating ? parseFloat(r.rating as unknown as string) : null,
    })));
  } catch (err) {
    req.log.error({ err }, "Error fetching featured products");
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET /products/new-arrivals
router.get("/new-arrivals", async (req, res) => {
  try {
    const rows = await db
      .select({
        id: productsTable.id,
        name: productsTable.name,
        description: productsTable.description,
        price: productsTable.price,
        originalPrice: productsTable.originalPrice,
        discount: productsTable.discount,
        imageUrl: productsTable.imageUrl,
        rating: productsTable.rating,
        reviewCount: productsTable.reviewCount,
        categoryId: productsTable.categoryId,
        categoryName: categoriesTable.name,
        brand: productsTable.brand,
        tags: productsTable.tags,
        isFeatured: productsTable.isFeatured,
        isNew: productsTable.isNew,
        inStock: productsTable.inStock,
        createdAt: productsTable.createdAt,
      })
      .from(productsTable)
      .leftJoin(categoriesTable, eq(productsTable.categoryId, categoriesTable.id))
      .where(eq(productsTable.isNew, true))
      .orderBy(desc(productsTable.createdAt))
      .limit(12);

    res.json(rows.map(r => ({
      ...r,
      price: parseFloat(r.price as unknown as string),
      originalPrice: r.originalPrice ? parseFloat(r.originalPrice as unknown as string) : null,
      rating: r.rating ? parseFloat(r.rating as unknown as string) : null,
    })));
  } catch (err) {
    req.log.error({ err }, "Error fetching new arrivals");
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET /products/:id
router.get("/:id", async (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const rows = await db
      .select({
        id: productsTable.id,
        name: productsTable.name,
        description: productsTable.description,
        price: productsTable.price,
        originalPrice: productsTable.originalPrice,
        discount: productsTable.discount,
        imageUrl: productsTable.imageUrl,
        rating: productsTable.rating,
        reviewCount: productsTable.reviewCount,
        categoryId: productsTable.categoryId,
        categoryName: categoriesTable.name,
        brand: productsTable.brand,
        tags: productsTable.tags,
        isFeatured: productsTable.isFeatured,
        isNew: productsTable.isNew,
        inStock: productsTable.inStock,
        createdAt: productsTable.createdAt,
      })
      .from(productsTable)
      .leftJoin(categoriesTable, eq(productsTable.categoryId, categoriesTable.id))
      .where(eq(productsTable.id, id))
      .limit(1);

    if (!rows.length) {
      res.status(404).json({ error: "Product not found" });
      return;
    }

    const r = rows[0];
    res.json({
      ...r,
      price: parseFloat(r.price as unknown as string),
      originalPrice: r.originalPrice ? parseFloat(r.originalPrice as unknown as string) : null,
      rating: r.rating ? parseFloat(r.rating as unknown as string) : null,
    });
  } catch (err) {
    req.log.error({ err }, "Error fetching product");
    res.status(500).json({ error: "Internal server error" });
  }
});

export default router;
