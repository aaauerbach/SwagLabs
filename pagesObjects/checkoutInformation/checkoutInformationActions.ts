import { CheckoutInformationPage } from './checkoutInformationElementsMap';

export class CheckoutInformationActions extends CheckoutInformationPage {
    async preencherPrimeiroNome(primeiroNome: string): Promise<void> {
        await this.firstName.fill(primeiroNome);
    }

    async preencherUltimoNome(ultimoNome: string): Promise<void> {
        await this.lastName.fill(ultimoNome);
    }

    async preencherCodigoPostal(codigoPostal: string): Promise<void> {
        await this.postalCode.fill(codigoPostal);
    }

    async clicarBotaoContinuar(): Promise<void> {
        await this.botaoContinuar.click();
    }   

    async clicarBotaoCancelar(): Promise<void> {
        await this.botaoCancelar.click();
    }

    async clicarBotaoFinalizar(): Promise<void> {
        await this.botaoFinalizar.click();
    }
} 
