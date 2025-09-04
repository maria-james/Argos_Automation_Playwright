import { Page, Locator } from '@playwright/test';

export class SearchResultPage {
  private page: Page;
  private resultsHeader: Locator;
  private addToTrolleyButtons: Locator;
  private continueButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.resultsHeader = page.locator("//h1[contains(@class,'SearchTerm')]");
    this.addToTrolleyButtons = page.locator("button[data-test='component-att-button']");
    this.continueButton = page.locator("//a[text()='Continue without insurance']");
  }

  // Get the search results header text
  async getResultsHeader(): Promise<string> {
    await this.resultsHeader.waitFor({ state: 'visible', timeout: 10000 });
    return await this.resultsHeader.textContent() ?? '';
  }

  // Add the first product to the trolley
 async addFirstProductToTrolley() {
  try {
    const count = await this.addToTrolleyButtons.count();
    if (count > 0) {
      const firstButton = this.addToTrolleyButtons.nth(0);

      // Ensure visible & enabled
      await firstButton.waitFor({ state: 'visible', timeout: 10000 });
      await firstButton.hover(); // ensures it's in view
      await firstButton.click({ timeout: 10000 });

      // ✅ Wait for the trolley overlay/continue button to appear
      await this.continueButton.waitFor({ state: 'visible', timeout: 10000 });
      await this.continueButton.click();
    } else {
      throw new Error('No Add to Trolley buttons found.');
    }
  } catch (e) {
    console.error('Error clicking Add to Trolley:', e);
  }
}
}