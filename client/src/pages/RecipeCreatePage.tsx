import { useState } from "react";
import { useNavigate } from "react-router";
import api from "../services/config.services.ts";
import type { Recipe } from "../types/recipe.ts";

function RecipeCreatePage() {

  const navigate = useNavigate();

  const [form, setForm] = useState<Recipe>({
    title: "",
    instructions: "",
    ingredients: "",
    servings: 1,
    isVegan: false,
    isVegetarian: false,
    isGlutenFree: false,
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const handleGenerateWithAI = () => {
    setErrorMessage("");
    setIsGenerating(true);

    // TODO: call the server to generate the recipe details with AI

    // The request is finished, whatever the result
    setIsGenerating(false);

  };

  const handleSubmit = async () => {
    try {
      await api.post("/recipes", form);
      navigate("/");
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h1>Create recipe</h1>
      <form>
        <div>
          <label>Title</label>
          <div className="title-row">
            <input
              type="text"
              name="title"
              value={form.title}
              maxLength={100}
              onChange={(e) => setForm({ ...form, title: e.target.value })}
            />
            <button type="button" onClick={handleGenerateWithAI} disabled={!form.title || isGenerating}>
              {isGenerating ? "Generating..." : "Generate with AI"}
            </button>
          </div>
        </div>

        {errorMessage && <p className="error">Error: {errorMessage}</p>}

        <div>
          <label>Instructions</label>
          <textarea
            name="instructions"
            value={form.instructions}
            onChange={(e) => setForm({ ...form, instructions: e.target.value })}
          />
        </div>

        <div>
          <label>Ingredients</label>
          <textarea
            name="ingredients"
            value={form.ingredients}
            onChange={(e) => setForm({ ...form, ingredients: e.target.value })}
          />
        </div>

        <div>
          <label>Servings</label>
          <input
            name="servings"
            type="number"
            value={form.servings}
            onChange={(e) => setForm({ ...form, servings: Number(e.target.value) })}
          />
        </div>

        <div>
          <input
            id="isVegan"
            name="isVegan"
            type="checkbox"
            checked={form.isVegan}
            onChange={(e) => setForm({ ...form, isVegan: e.target.checked })}
          />
          <label htmlFor="isVegan">Vegan</label>
        </div>

        <div>
          <input
            id="isVegetarian"
            name="isVegetarian"
            type="checkbox"
            checked={form.isVegetarian}
            onChange={(e) => setForm({ ...form, isVegetarian: e.target.checked })}
          />
          <label htmlFor="isVegetarian">Vegetarian</label>
        </div>

        <div>
          <input
            id="isGlutenFree"
            name="isGlutenFree"
            type="checkbox"
            checked={form.isGlutenFree}
            onChange={(e) => setForm({ ...form, isGlutenFree: e.target.checked })}
          />
          <label htmlFor="isGlutenFree">Gluten free</label>
        </div>

        <button type="button" onClick={handleSubmit}>
          Create
        </button>
      </form>
    </div>
  );
}

export default RecipeCreatePage;
