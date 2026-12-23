export default function RecipeDetails() {
  return (
    <main className="recipe-details">
      <h2>Detalhes da Receita</h2>
      <article className="recipe-card">
        <h2>{name}</h2>
        <p>Tempo de preparo: {time}</p>
      </article>
    </main>
  );
}

