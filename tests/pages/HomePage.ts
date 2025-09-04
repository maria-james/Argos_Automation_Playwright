import { Page, Locator } from '@playwright/test';

export class HomePage {
  private page: Page;
  private searchInput: Locator;
  private searchButton: Locator;
  private acceptCookiesBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchInput = page.locator('#searchTerm');
    this.searchButton = page.locator("//button[@data-test='search-button']");
    this.acceptCookiesBtn = page.locator('#onetrust-accept-btn-handler');
  }

  // Accept cookies if the popup appears
  async acceptCookiesIfPresent() {
  try {
    // Wait for the cookie button to be visible for up to 8 seconds
    await this.acceptCookiesBtn.waitFor({ state: 'visible', timeout: 15000 });
    await this.acceptCookiesBtn.click();
  } catch (e) {
    // Timeout or element not found → cookie popup didn't appear
    // Safe to continue
  }
}
  // Enter product name in search input field
  async searchInputField(product: string) {
    await this.searchInput.fill(product);
  }

  // Click the search button
  async clickSearchButton() {
    await this.searchButton.waitFor({ state: 'visible', timeout: 10000 });
    await this.searchButton.click();
  }
}