import {expect } from '@playwright/test';
import { test } from '../helpers/auth.fixture';
import { HomeActions } from '../pagesObjects/home/homeActions';
import { CartActions } from '../pagesObjects/cart/cartActions';

test.beforeEach(async ({ authenticatedPage }) => {
    await expect(authenticatedPage).toHaveURL(/inventory\.html/);
});

test('Cenário: CT-01 Adicionar itens ao carrinho, remover itens e verificar a quantidade', async ({ authenticatedPage }) => {
    const homeActions = new HomeActions(authenticatedPage);
    const cartActions = new CartActions(authenticatedPage);
    
    await test.step('Dado que eu adicione 3 itens ao carrinho de compras', async () => {
        await homeActions.clicarBotaoAddToCart(1, 3, 5);
    });

    await test.step('Quando eu clico no carrinho de compras', async () => {
        await homeActions.clicarShoppingCart();
    });

    await test.step('E eu remova 1 item do carrinho de compras', async () => {
        await cartActions.clicarCartItem(3);
    }); 

    await test.step('Então devo ver a quantidade de itens no carrinho igual a 2', async () => {
        const quantidadeItens = await homeActions.obterQuantidadeItensCarrinho();
        expect(quantidadeItens).toBe(2);
    })
});

test('Cenário: CT-02 Continuar comprando', async ({ authenticatedPage }) => {
    const homeActions = new HomeActions(authenticatedPage);
    const cartActions = new CartActions(authenticatedPage);
    
    await test.step('Dado que eu adicione 3 itens ao carrinho de compras', async () => {
        await homeActions.clicarBotaoAddToCart(1, 3, 5);
    });

    await test.step('Quando eu clico no carrinho de compras', async () => {
        await homeActions.clicarShoppingCart();
    });

    await test.step('E eu clico no botão "Continue Shopping"', async () => {
        await cartActions.clicarContinuarComprando();
    });

    await test.step('Então devo ser redirecionado para a página de produtos', async () => {
        await expect(authenticatedPage).toHaveURL(/inventory\.html/);
    });
});
