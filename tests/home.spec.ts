import { expect } from '@playwright/test';
import { test } from '../helpers/auth.fixture';
import { HomeActions } from '../pagesObjects/home/homeActions';

test.beforeEach(async ({ authenticatedPage }) => {
    await expect(authenticatedPage).toHaveURL(/inventory\.html/);
});

test('Cenário: CT-01 Navegar pelo menu hamburguer', async ({ authenticatedPage }) => {
    const homeActions = new HomeActions(authenticatedPage);

    await test.step('Dado que eu abra o menu hamburguer', async () => {
        await homeActions.clicarMenuHambuguer();
    });

    await test.step('Quando eu clicar na opção "Dynamic Catalog"', async () => {
        await homeActions.clicarDynamicCatalog();
    });

    await test.step('Então deve aparecer as opções "Lazy Load", "Spinner" e "Slider"', async () => {
        await expect(homeActions.lazyLoad).toBeVisible();
        await expect(homeActions.spinner).toBeVisible();
        await expect(homeActions.slider).toBeVisible();
    });
});

test('Cenário: CT-02 Navegar pelo menu hamburguer e clicar em "About"', async ({ authenticatedPage }) => {
    const homeActions = new HomeActions(authenticatedPage);

    await test.step('Dado que eu abra o menu hamburguer', async () => {
        await homeActions.clicarMenuHambuguer();
    });

    await test.step('Quando eu clicar na opção "About"', async () => {
        await homeActions.clicarAbout();
    });

    await test.step('Então devo ser redirecionado para a página do Sauce Labs', async () => {
        await expect(authenticatedPage).toHaveURL(/saucelabs\.com/);
    });
});

test('Cenário: CT-03 Adicionar itens ao carrinho de compras e verificar a quantidade', async ({ authenticatedPage }) => {
    const homeActions = new HomeActions(authenticatedPage);

    await test.step('Dado que eu adicione 3 itens ao carrinho de compras', async () => {
        await homeActions.clicarBotaoAddToCart(1, 3, 5);
    });

    await test.step('Então devo ver a quantidade de itens no carrinho igual a 3', async () => {
        const quantidadeItens = await homeActions.obterQuantidadeItensCarrinho();
        expect(quantidadeItens).toBe(3);
    });    
});

test('Cenário: CT-04 Adicionar itens ao carrinho, remover itens e verificar a quantidade', async ({ authenticatedPage }) => {
    const homeActions = new HomeActions(authenticatedPage);

    await test.step('Dado que eu adicione 3 itens ao carrinho de compras', async () => {
        await homeActions.clicarBotaoAddToCart(1, 3, 5);
    });

    await test.step('Quando eu remova 1 item do carrinho de compras', async () => { 
        await homeActions.clicarBotaoRemove(3);
    });

    await test.step('Então devo ver a quantidade de itens no carrinho igual a 2', async () => {
        const quantidadeItens = await homeActions.obterQuantidadeItensCarrinho();
        expect(quantidadeItens).toBe(2);
    });    
});
