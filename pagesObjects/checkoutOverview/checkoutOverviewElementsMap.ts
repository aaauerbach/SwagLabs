import { Page, Locator } from "@playwright/test";

export class CheckoutOverviewPage {
    readonly page: Page;
    readonly backHomeButton: Locator;
    readonly generatePDFOrderButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.backHomeButton = page.locator('#back-to-products');
        this.generatePDFOrderButton = page.locator('#generate-pdf-order');  
    }
} 