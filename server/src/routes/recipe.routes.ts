import { Router } from "express";
import Recipe from "../models/Recipe.model.ts";

const router = Router();

// ℹ️ No try/catch needed: Express 5 automatically sends errors from async routes to the error handler.

// GET /api/recipes
router.get("/", async (_req, res) => {
  const allRecipes = await Recipe.find().select("title");
  res.json(allRecipes);
});

// GET /api/recipes/:recipeId
router.get("/:recipeId", async (req, res) => {
  const recipe = await Recipe.findById(req.params.recipeId);
  res.json(recipe);
});

// POST /api/recipes
router.post("/", async (req, res) => {
  const newRecipe = await Recipe.create({
    title: req.body.title,
    instructions: req.body.instructions,
    ingredients: req.body.ingredients,
    servings: req.body.servings,
    isVegan: req.body.isVegan,
    isVegetarian: req.body.isVegetarian,
    isGlutenFree: req.body.isGlutenFree,
  });
  res.status(201).json(newRecipe);
});

export default router;
