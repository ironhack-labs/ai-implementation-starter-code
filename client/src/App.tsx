import { Routes, Route } from "react-router";
import Navbar from "./components/Navbar.tsx";
import RecipeListPage from "./pages/RecipeListPage.tsx";
import RecipeDetailsPage from "./pages/RecipeDetailsPage.tsx";
import RecipeCreatePage from "./pages/RecipeCreatePage.tsx";

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<RecipeListPage />} />
          <Route path="/recipes/:recipeId" element={<RecipeDetailsPage />} />
          <Route path="/recipes/create" element={<RecipeCreatePage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
