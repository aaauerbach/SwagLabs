# Testes automatizados - Swag Labs

Projeto de testes E2E desenvolvido com **Playwright** e **TypeScript** para validar o fluxo de login e funcionalidades da página inicial do [SauceDemo](https://www.saucedemo.com/).

## Arquitetura do projeto

```text
SwagLabs/
├── data/
│   └── users.json
├── helpers/
│   └── auth.fixture.ts
├── pagesObjects/
│   ├── home/
│   │   ├── homeActions.ts
│   │   └── homeElementsMap.ts
│   └── login/
│       ├── loginActions.ts
│       └── loginElementsMap.ts
├── tests/
│   ├── home.spec.ts
│   └── login.spec.ts
├── playwright.config.ts
├── package.json
└── readme.md
```

## Descrição das pastas

### `tests/`

Contém os cenários executados pelo Playwright.

- `login.spec.ts`: validações de login, incluindo usuário válido, inválido e bloqueado.
- `home.spec.ts`: testes da página de produtos, menu, navegação e carrinho.

Os cenários são organizados com `test.describe()` e `test.step()` para facilitar a leitura dos resultados.

### `pagesObjects/`

Implementa o padrão **Page Object Model (POM)**.

- **Elements Map**: concentra os locators e elementos da página.
- **Actions**: concentra as ações realizadas pelo usuário, como abrir uma página, preencher campos e clicar em botões.

Essa separação evita locators repetidos nos testes e facilita a manutenção quando a interface é alterada.

### `helpers/`

Contém fixtures reutilizáveis.

- `auth.fixture.ts` cria uma página autenticada reutilizada pelos testes da página inicial. A fixture realiza o login antes de cada teste que utiliza `authenticatedPage`.

### `data/`

Armazena dados externos utilizados pelos testes.

- `users.json` contém usuários válidos e inválidos utilizados nos cenários de login.

### Configuração do Playwright

O arquivo `playwright.config.ts` define:

- Pasta principal dos testes: `tests/`;
- Execução paralela dos testes;
- URL base da aplicação: `baseURL`;
- Projeto Chromium com Desktop Chrome;
- Projeto Firefox com Desktop Firefox;
- Projeto WebKit com Desktop Safari;
- Relatório HTML;
- Rastreamento em novas tentativas.

Os testes podem navegar a partir da URL base usando caminhos relativos, por exemplo:

```typescript
await page.goto('/');
```

## Pré-requisitos

- Node.js;
- npm;
- Dependências do projeto.

## Instalação

Na raiz do projeto, execute:

```bash
npm install
npx playwright install
```

## Execução dos testes

Executar toda a suíte:

```bash
npx playwright test
```

Executar apenas os testes de login:

```bash
npx playwright test tests/login.spec.ts
```

Executar apenas os testes da página inicial:

```bash
npx playwright test tests/home.spec.ts
```

Executar em um navegador específico:

```bash
npx playwright test --project=chromium
npx playwright test --project=firefox
npx playwright test --project=webkit
```

Abrir a interface do Playwright:

```bash
npx playwright test --ui
```

## Relatórios e artefatos

Após a execução, o Playwright gera:

- `playwright-report/`: relatório HTML.
- `test-results/`: informações e artefatos da última execução.

Para abrir o relatório HTML:

```bash
npx playwright show-report
```
