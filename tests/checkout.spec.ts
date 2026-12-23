import {expect } from '@playwright/test';
import { test } from '../helpers/auth.fixture';
import { HomeActions } from '../pagesObjects/home/homeActions';
import { CartActions } from '../pagesObjects/cart/cartActions';
import { CheckoutInformationActions } from '../pagesObjects/checkoutInformation/checkoutInformationActions';
import { CheckoutOverviewActions } from '../pagesObjects/checkoutOverview/chekoutOverviewActions';
import { lerPdf, salvarPdf } from '../helpers/downloadPdf';

test.beforeEach(async ({ authenticatedPage }) => {
    await expect(authenticatedPage).toHaveURL(/inventory\.html/);
});

function converterPreco(preco: string): number {
    return Number(preco.replace(/[$,]/g, '').trim());
}

test('Cenário: CT-01 Finalizar compra de itens', async ({ authenticatedPage }) => { 
    const homeActions = new HomeActions(authenticatedPage);
    const cartActions = new CartActions(authenticatedPage); 
    const checkoutInformationActions = new CheckoutInformationActions(authenticatedPage);
    const checkoutOverviewActions = new CheckoutOverviewActions(authenticatedPage);
    let caminhoPdf: string;
    let itensSelecionados: Array<{ nomeProduto: string; preco: string }> = [];

    await test.step('Dado que eu adicione 3 itens ao carrinho de compras', async () => {
        itensSelecionados = await homeActions.clicarBotaoAddToCart(1, 3, 5);
    }); 
    
    await test.step('Quando eu clico no carrinho de compras', async () => {
        await homeActions.clicarShoppingCart();
    });

    await test.step('E eu clico no botão "Checkout"', async () => {
        await cartActions.clicarBotaoCheckout();
    });

    await test.step('E eu preencho os campos de informações do checkout', async () => {
        await checkoutInformationActions.preencherPrimeiroNome('João');
        await checkoutInformationActions.preencherUltimoNome('Silva');
        await checkoutInformationActions.preencherCodigoPostal('12345-678');
    });

    await test.step('E eu clico no botão "Continue"', async () => {
        await checkoutInformationActions.clicarBotaoContinuar();
    });

    await test.step('E eu clico no botão "Finish"', async () => {
        await checkoutInformationActions.clicarBotaoFinalizar();
    });

    await test.step('E eu clico no botão "Generate PDF Order"', async () => {
        const pdfBaixado = await salvarPdf(
            authenticatedPage,
            checkoutOverviewActions.generatePDFOrderButton,
            'pedido.pdf',
        );
        caminhoPdf = pdfBaixado.caminhoArquivo;
    });

    await test.step('Então o PDF deve conter os dados informados e os totais calculados corretamente', async () => {
        const textoPdf = await lerPdf(caminhoPdf);

        expect(textoPdf).toContain('João Silva');
        expect(textoPdf).toContain('12345-678');

        for (const item of itensSelecionados) {
            expect(textoPdf).toContain(item.nomeProduto);
            expect(textoPdf).toContain(item.preco);
        }

        const subtotalEsperado = itensSelecionados.reduce(
            (subtotal, item) => subtotal + converterPreco(item.preco),
            0,
        );
        const impostoEsperado = Number((subtotalEsperado * 0.08).toFixed(2));
        const totalEsperado = Number((subtotalEsperado + impostoEsperado).toFixed(2));

        expect(textoPdf).toContain(`Item total $${subtotalEsperado.toFixed(2)}`);
        expect(textoPdf).toContain(`Tax $${impostoEsperado.toFixed(2)}`);
        expect(textoPdf).toContain(`Total $${totalEsperado.toFixed(2)}`);
    });

});