const recipes = [
  {
    id: 1,
    name: "Bolo de Chocolate",
    time: "50 minutos"
  },
  {
    id: 2,
    name: "Strogonoff de Frango",
    time: "30 minutos"
  },
  {
    id: 3,
    name: "Pão de Queijo",
    time: "40 minutos"
  }
];

{recipes.map((recipe) => (
  <RecipeCard
    key={recipe.id}
    name={recipe.name}
    time={recipe.time}
  />
))}