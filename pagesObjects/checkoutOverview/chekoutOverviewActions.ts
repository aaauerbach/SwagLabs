import { CheckoutOverviewPage } from "./checkoutOverviewElementsMap";

export class CheckoutOverviewActions extends CheckoutOverviewPage {
    async clicarBotaoBackHome(): Promise<void> {
        await this.backHomeButton.click();
    }
    
    async clicarBotaoGerarPDF(): Promise<void> {
        await this.generatePDFOrderButton.click();
    }
}