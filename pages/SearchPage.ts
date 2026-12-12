
import { Locator, Page } from '@playwright/test';


export class SearchPage{

    readonly searchInput: Locator;
    readonly searchButton: Locator;
    readonly productNames: Locator;
    readonly productCards: Locator;
    readonly resultsList: Locator;
    readonly allProductCards: Locator;


    constructor(private page: Page){
        this.searchInput = page.locator('[data-test="search-query"]');
        this.searchButton = page.locator('[data-test="search-submit"]');
        this.productNames = page.locator('[data-test="product-name"]');
        this.resultsList = page.locator('[data-test="search_completed"]');
        this.productCards = this.resultsList.locator('a.card');
        this.allProductCards = page.locator('a.card');
    }

    async goto(){
        await this.page.goto("/")
    }

    async searchProduct(name: string){
        await this.searchInput.fill(name);
        await this.searchButton.click();    
    }

}
