import { Router, type IRouter } from "express";
import healthRouter from "./health";
import productsRouter from "./products";
import categoriesRouter from "./categories";
import bannersRouter from "./banners";
import cartRouter from "./cart";
import ordersRouter from "./orders";
import statsRouter from "./stats";

const router: IRouter = Router();

router.use(healthRouter);
router.use("/products", productsRouter);
router.use("/categories", categoriesRouter);
router.use("/banners", bannersRouter);
router.use("/cart", cartRouter);
router.use("/orders", ordersRouter);
router.use("/stats", statsRouter);

export default router;
