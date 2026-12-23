import { HomePage } from './homeElementsMap';

export type ProdutoSelecionado = {
    nomeProduto: string;
    preco: string;
};

export class HomeActions extends HomePage {
    async clicarMenuHambuguer(): Promise<void> {
        await this.menuHamburguer.click();
    }

    async clicarAllItens(): Promise<void> {
        await this.allItens.click();
    }

    async clicarDynamicCatalog(): Promise<void> {
        await this.dynamicCatalog.click();
    }
    
    async clicarLazyLoad(): Promise<void> {
        await this.lazyLoad.click();
    }

    async clicarSpinner(): Promise<void> {
        await this.spinner.click();
    }   

    async clicarSlider(): Promise<void> {
        await this.slider.click();
    }

    async clicarAbout(): Promise<void> {
        await this.about.click();
    }

    async clicarLogout(): Promise<void> {
        await this.logout.click();
    }
    
    async clicarResetAppState(): Promise<void> {
        await this.resetAppState.click();
    }

    async clicarBotaoAddToCart(...posicoes: number[]): Promise<ProdutoSelecionado[]> {
        const produtosSelecionados: ProdutoSelecionado[] = [];

        for (const posicao of posicoes) {
            const item = this.inventoryItems.nth(posicao - 1);
            const nome = await this.inventoryItemName.nth(posicao - 1).textContent();
            const preco = await this.inventoryItemPrice.nth(posicao - 1).textContent();

            produtosSelecionados.push({
                nomeProduto: nome?.trim() ?? '',
                preco: preco?.trim() ?? '',
            });

            await item
                .getByRole('button', { name: 'Add to cart' })
                .click();
        }

        return produtosSelecionados;
    }

    async clicarBotaoRemove(...posicoes: number[]): Promise<void> {
        for (const posicao of posicoes) {
            await this.inventoryItems
            .nth(posicao - 1)
            .getByRole('button', { name: 'Remove' })
            .click();
        }
    }

    async clicarShoppingCart(): Promise<void> {
        await this.shoppingCart.click();
    }

    async obterQuantidadeItensCarrinho(): Promise<number> {
        const quantidadeItens = await this.shoppingCart.locator('.shopping_cart_badge').textContent();
        return quantidadeItens ? parseInt(quantidadeItens) : 0;
    }
}
