# Arquitetura inicial

## Visão em camadas

- **Frontend:** React + Vite + Tailwind CSS. Responsável por telas, navegação, estado de interface e chamadas HTTP.
- **Backend:** PHP. Expõe uma API HTTP/JSON, valida entradas, aplica regras de negócio e controla autenticação/autorização.
- **Banco de dados:** MySQL. Armazena usuários, receitas, ingredientes e relações.
- **Integrações externas:** camada de serviços no backend para consultar provedores de receitas quando uma fonte/API adequada for escolhida.

## Organização prevista

```text
frontend/
  public/
  src/
    assets/
    components/
    pages/
    services/
    hooks/
    contexts/
    styles/
backend/
  config/
  controllers/
  models/
  routes/
  middlewares/
  services/
  helpers/
  migrations/
  database/
  public/
docs/
```

## Princípios
- Separar apresentação, regras de negócio e persistência.
- Nunca confiar apenas na validação do navegador.
- Verificar no servidor se o usuário tem permissão para alterar um recurso.
- Usar variáveis de ambiente para configurações sensíveis.
- Definir contratos claros para os endpoints da API.

## Decisões ainda em aberto
- Estratégia de autenticação (sessão ou token).
- Provedor externo de receitas e termos de uso.
- Hospedagem do frontend, API e banco de dados.
