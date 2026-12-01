import { useEffect, useState } from "react";
import { Link } from "react-router";
import api from "../services/config.services.ts";
import type { Recipe } from "../types/recipe.ts";

// The list endpoint only returns the _id and title of each recipe
type RecipeListItem = Pick<Recipe, "_id" | "title">;

function RecipeListPage() {
  const [recipes, setRecipes] = useState<RecipeListItem[] | null>(null);

  useEffect(() => {
    const fetchRecipes = async () => {
      try {
        const response = await api.get<RecipeListItem[]>("/recipes");
        setRecipes(response.data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchRecipes();
  }, []);

  if (!recipes) return <div>Loading…</div>;

  return (
    <div>
      <h1>Recipes</h1>
      <ul className="recipe-list">
        {recipes.map((recipe) => (
          <li key={recipe._id}>
            <Link to={`/recipes/${recipe._id}`}>{recipe.title}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default RecipeListPage;
