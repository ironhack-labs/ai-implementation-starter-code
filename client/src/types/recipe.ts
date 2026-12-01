// Shape of a recipe. `_id` is optional because new recipes (e.g. the create form) don't have one yet.
export type Recipe = {
  _id?: string;
  title: string;
  instructions: string;
  ingredients: string;
  servings: number;
  isVegan: boolean;
  isVegetarian: boolean;
  isGlutenFree: boolean;
};
