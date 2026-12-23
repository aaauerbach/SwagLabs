import { CartPage } from './cartElementsMap';

export class CartActions extends CartPage {
    async clicarCartItem(...posicoes: number[]): Promise<void> {
        for (const posicao of posicoes) {
            await this.cartItem
                .nth(posicao - 1)
                .getByRole('button', { name: 'Remove' })
                .click();
        }
    }

    async clicarContinuarComprando(): Promise<void> {
        await this.botaoContinuarComprando.click();
    }

    async clicarBotaoCheckout(): Promise<void> {
        await this.buttonCheckout.click();
    }
}