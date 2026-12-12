
import { expect, Locator, Page } from '@playwright/test';


export class SearchPage{

    readonly searchInput: Locator;
    readonly searchButton: Locator;
    readonly productNames: Locator;
    readonly productPrices: Locator;
    readonly productCards: Locator;
    readonly resultsList: Locator;
    readonly allProductCards: Locator;
    readonly noResultsMessage: Locator;
    readonly sortSelect: Locator;
    readonly filtersPanel: Locator;
    readonly maxPriceHandle: Locator;
    readonly nextPageButton: Locator;
    readonly prevPageButton: Locator;
    readonly prevPageItem: Locator;
    readonly activePage: Locator;


    constructor(private page: Page){
        this.searchInput = page.locator('[data-test="search-query"]');
        this.searchButton = page.locator('[data-test="search-submit"]');
        this.productNames = page.locator('[data-test="product-name"]');
        this.productPrices = page.locator('[data-test="product-price"]');
        this.resultsList = page.locator('[data-test="search_completed"]');
        this.productCards = this.resultsList.locator('a.card');
        this.allProductCards = page.locator('a.card');
        this.noResultsMessage = page.getByText('There are no products found.');
        this.sortSelect = page.locator('[data-test="sort"]');
        this.filtersPanel = page.locator('#filters');
        this.maxPriceHandle = page.locator('.ngx-slider-pointer-max');
        this.nextPageButton = page.locator('[data-test="pagination-next"]');
        this.prevPageButton = page.locator('[data-test="pagination-prev"]');
        this.prevPageItem = page.locator('ul.pagination li.page-item').first();
        this.activePage = page.locator('ul.pagination li.page-item.active');
    }

    async goto(){
        await Promise.all([
            this.page.waitForResponse(response => response.url().includes('/products')),
            this.page.goto("/"),
        ]);
    }

    async searchProduct(name: string){
        await this.searchInput.fill(name);
        await this.applyAndWaitForResults(() => this.searchButton.click());
    }

    async sortBy(option: string){
        await this.applyAndWaitForResults(() => this.sortSelect.selectOption(option));
    }

    async filterByCategory(name: string){
        await this.applyAndWaitForResults(() => this.filterLabel(name).click());
    }

    async filterByBrand(name: string){
        await this.applyAndWaitForResults(() => this.filterLabel(name).click());
    }

    async setMaxPrice(steps: number){
        // Each key press fires a request, so callers must wait for the list to settle (e.g. with toPass)
        await this.maxPriceHandle.focus();
        for (let i = 0; i < steps; i++) {
            await this.page.keyboard.press('ArrowLeft');
        }
    }

    async goToPage(pageNumber: number){
        await this.applyAndWaitForResults(() =>
            this.page.getByRole('button', { name: `Page-${pageNumber}` }).click()
        );
    }

    async goToNextPage(){
        const current = Number(await this.activePage.textContent());
        await this.applyAndWaitForResults(() => this.nextPageButton.click());
        await expect(this.activePage).toHaveText(String(current + 1));
    }

    async getProductNames(): Promise<string[]>{
        return (await this.productNames.allTextContents()).map(name => name.trim());
    }

    async getPageCount(): Promise<number>{
        await this.page.locator('ul.pagination').waitFor({ state: 'visible' });
        // The pagination list holds the "previous" and "next" items besides the page numbers
        const items = await this.page.locator('ul.pagination li.page-item').count();
        return items - 2;
    }

    async openCategoryFromMenu(menuItem: string){
        // Category links live inside the "Categories" dropdown, so open it first
        await this.page.locator('[data-test="nav-categories"]').click();
        await this.page.locator(`[data-test="nav-${menuItem}"]`).click();
    }

    async getProductPrices(): Promise<number[]>{
        const texts = await this.productPrices.allTextContents();
        return texts.map(text => Number(text.replace('$', '').trim()));
    }

    private filterLabel(name: string): Locator {
        return this.filtersPanel.locator('label').filter({ hasText: new RegExp(`^\\s*${name}\\s*$`) });
    }

    private async applyAndWaitForResults(action: () => Promise<unknown>){
        await Promise.all([
            this.page.waitForResponse(response => response.url().includes('/products')),
            action(),
        ]);
    }

}
