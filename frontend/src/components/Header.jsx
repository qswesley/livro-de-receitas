export default function Header() {
  return (
    <header className="header">
      <h1>Livro de Receitas</h1>
      <nav>
        <ul>
          <li><a href="/">Início</a></li>
          <li><a href="/receitas">Receitas</a></li>
          <li><a href="/categorias">Categorias</a></li>
          <li><a href="/sobre">Sobre</a></li>
        </ul>
        <button className="btn btn-outline">Entrar</button>
        <button className="btn btn-primary">Adicionar Receita</button>
        <button className="btn btn-secondary">Pesquisar</button>
      </nav>
    </header>
  );
}
