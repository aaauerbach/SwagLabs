import { Page, Locator } from 'playwright';

export class HomePage {
    readonly page: Page;
    readonly menuHamburguer: Locator;  
    readonly allItens: Locator;
    readonly dynamicCatalog: Locator;
    readonly lazyLoad: Locator;
    readonly spinner: Locator;
    readonly slider: Locator;
    readonly about: Locator;
    readonly logout: Locator;
    readonly resetAppState: Locator;
    readonly inventoryItems: Locator;
    readonly shoppingCart: Locator;
    readonly inventoryItemName: Locator;
    readonly inventoryItemPrice: Locator;

    constructor(page: Page) {
        this.page = page;
        this.menuHamburguer = page.locator('#react-burger-menu-btn');
        this.allItens = page.locator('#inventory_sidebar_link');
        this.dynamicCatalog = page.locator('#dynamic_catalog_sidebar_link');
        this.lazyLoad = page.locator('#dynamic_catalog_lazy_load_link');
        this.spinner = page.locator('#dynamic_catalog_spinner_link');
        this.slider = page.locator('#dynamic_catalog_slider_link');
        this.about = page.locator('#about_sidebar_link');
        this.logout = page.locator('#logout_sidebar_link');
        this.resetAppState = page.locator('#reset_sidebar_link');
        this.inventoryItems = page.locator('.inventory_item');
        this.shoppingCart = page.locator('.shopping_cart_link');
        this.inventoryItemName = page.locator('.inventory_item_name');
        this.inventoryItemPrice = page.locator('.inventory_item_price');
    }  
}