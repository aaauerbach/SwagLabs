import { Page, Locator } from "@playwright/test";

export class CheckoutInformationPage {
    readonly page: Page;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly postalCode: Locator;
    readonly botaoContinuar: Locator;
    readonly botaoCancelar: Locator;
    readonly botaoFinalizar: Locator;
    readonly cartItem: Locator;
    

    constructor(page: Page) {
        this.page = page;
        this.firstName = page.locator('#first-name');
        this.lastName = page.locator('#last-name');
        this.postalCode = page.locator('#postal-code');
        this.botaoContinuar = page.locator('#continue');
        this.botaoCancelar = page.locator('#cancel');
        this.botaoFinalizar = page.locator('#finish');
        this.cartItem = page.locator('.cart_item'); 
    }
} 