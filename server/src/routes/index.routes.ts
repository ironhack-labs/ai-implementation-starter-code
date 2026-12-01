import { Router } from "express";
import recipeRouter from "./recipe.routes.ts";

const router = Router();

// ℹ️ Organize and connect all your route files here.
router.use("/recipes", recipeRouter);

export default router;
