# Testes automatizados - Swag Labs

Projeto de testes E2E desenvolvido com **Playwright** e **TypeScript** para validar os fluxos de login, produtos, carrinho e checkout do [SauceDemo](https://www.saucedemo.com/).

Os testes também baixam e validam o PDF gerado na finalização do pedido, incluindo dados do cliente, produtos, preços e totais.

## Arquitetura do projeto

```text
SwagLabs/
├── data/
│   └── users.json
├── helpers/
│   ├── auth.fixture.ts
│   └── downloadPdf.ts
├── pagesObjects/
│   ├── cart/
│   │   ├── cartActions.ts
│   │   └── cartElementsMap.ts
│   ├── checkoutInformation/
│   │   ├── checkoutInformationActions.ts
│   │   └── checkoutInformationElementsMap.ts
│   ├── checkoutOverview/
│   │   ├── chekoutOverviewActions.ts
│   │   └── checkoutOverviewElementsMap.ts
│   ├── home/
│   │   ├── homeActions.ts
│   │   └── homeElementsMap.ts
│   └── login/
│       ├── loginActions.ts
│       └── loginElementsMap.ts
├── tests/
│   ├── cart.spec.ts
│   ├── checkout.spec.ts
│   ├── home.spec.ts
│   └── login.spec.ts
├── playwright.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Descrição das pastas

### `tests/`

Contém os cenários executados pelo Playwright.

- `login.spec.ts`: validações de login, incluindo usuário válido, inválido e bloqueado.
- `home.spec.ts`: testes da página de produtos, menu e carrinho.
- `cart.spec.ts`: validações de remoção de itens e retorno à página de produtos.
- `checkout.spec.ts`: validações do preenchimento das informações, finalização da compra e conteúdo do PDF.

Os cenários são organizados com `test.describe()` e `test.step()` para facilitar a leitura dos resultados.

### `pagesObjects/`

Implementa o padrão **Page Object Model (POM)**.

- **Elements Map**: concentra os locators e elementos da página.
- **Actions**: concentra as ações realizadas pelo usuário, como abrir uma página, preencher campos e clicar em botões.

Essa separação evita locators repetidos nos testes e facilita a manutenção quando a interface é alterada.

### `helpers/`

Contém fixtures reutilizáveis.

- `auth.fixture.ts` cria uma página autenticada reutilizada pelos testes da página inicial. A fixture realiza o login antes de cada teste que utiliza `authenticatedPage`.
- `downloadPdf.ts` fornece funções para baixar, salvar e ler PDFs.

Os PDFs são armazenados em `test-results/downloads/`.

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

O projeto utiliza `pdf-parse` para extrair o texto do PDF baixado e `@types/node` para os recursos do Node.js utilizados pelos helpers.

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

Executar apenas os testes do carrinho:

```bash
npx playwright test tests/cart.spec.ts
```

Executar apenas os testes de checkout:

```bash
npx playwright test tests/checkout.spec.ts
```

Executar a verificação de tipos TypeScript:

```bash
npx tsc --noEmit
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
- `test-results/downloads/pedido.pdf`: PDF gerado pelo cenário de checkout.

## Validação dos dados do PDF

O cenário de checkout captura os itens selecionados na página inicial em uma lista de objetos. Cada objeto contém:

```typescript
{
    nomeProduto: string;
    preco: string;
}
```

O helper `salvarPdf()` aguarda o evento de download e grava o arquivo em `test-results/downloads/`.
O helper `lerPdf()` extrai o texto do PDF com `pdf-parse`.

As validações do PDF incluem:

- Nome e CEP informados no checkout;
- Nome e preço de todos os produtos selecionados;
- Soma dos preços dos produtos;
- Imposto calculado;
- Total final exibido no PDF.

Para abrir o relatório HTML:

```bash
npx playwright show-report
```

teste rebase usuario 1
teste rebase usuario 2
