import { Page, Locator } from "@playwright/test";

export class CartPage {
    readonly page: Page;
    readonly cartItem: Locator;
    readonly botaoContinuarComprando: Locator;
    readonly buttonCheckout: Locator;

    constructor(page: Page) {
        this.page = page;
        this.cartItem = page.locator('.cart_item');
        this.botaoContinuarComprando = page.locator('#continue-shopping');
        this.buttonCheckout = page.locator('.btn_action');
    }
}