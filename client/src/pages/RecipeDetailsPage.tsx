import { useEffect, useState } from "react";
import { useParams } from "react-router";
import api from "../services/config.services.ts";
import type { Recipe } from "../types/recipe.ts";

function RecipeDetailsPage() {
  const { recipeId } = useParams();
  const [recipe, setRecipe] = useState<Recipe | null>(null);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const response = await api.get<Recipe>(`/recipes/${recipeId}`);
        setRecipe(response.data);
      } catch (error) {
        console.error(error);
      }
    };

    fetchRecipe();
  }, [recipeId]);

  if (!recipe) return <div>Loading…</div>;

  return (
    <div className="recipe-details">
      <h1>{recipe.title}</h1>

      <section>
        <h2>Servings</h2>
        <p>{recipe.servings}</p>
      </section>

      <section>
        <h2>Ingredients</h2>
        <p className="multiline">{recipe.ingredients}</p>
      </section>

      <section>
        <h2>Instructions</h2>
        <p className="multiline">{recipe.instructions}</p>
      </section>

      <section>
        <h2>Dietary</h2>
        <p>Vegan: {recipe.isVegan ? "Yes" : "No"}</p>
        <p>Vegetarian: {recipe.isVegetarian ? "Yes" : "No"}</p>
        <p>Gluten Free: {recipe.isGlutenFree ? "Yes" : "No"}</p>
      </section>
    </div>
  );
}

export default RecipeDetailsPage;
