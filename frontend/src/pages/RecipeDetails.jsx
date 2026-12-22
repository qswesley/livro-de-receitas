export default function RecipeDetails() {
  return (
    <main className="recipe-details">
      <h2>Detalhes da Receita</h2>
      <article className="recipe-card">
        <h2>{recipe.name}</h2>
        <p>Tempo de preparo: {recipe.time}</p>
      </article>
    </main>
  );
}

