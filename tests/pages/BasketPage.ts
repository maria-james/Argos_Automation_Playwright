import { Page, Locator } from '@playwright/test';

export class BasketPage {
  private page: Page;
  private productImage: Locator;
  private productTitle: Locator;
  private backButton: Locator;
  private quantityDropdown: Locator;
  private subtotal: Locator;
  private unitPrice: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productImage = page.locator("img[data-test='product-image']");
    this.productTitle = page.locator("h4[data-test='component-quick-view-content-title']");
    this.backButton = page.locator("button[data-test='component-quick-view-content-button-att-override']");
    this.quantityDropdown = page.locator("select[data-e2e='product-quantity']");
    this.subtotal = page.locator("span[data-e2e='product-line-price']");
    this.unitPrice = page.locator("span[data-e2e='product-unit-price']");
  }

  // Get the product name in the basket
  async getProductNameInBasket() {
    await this.productImage.waitFor({ state: 'visible', timeout: 10000 });
    await this.productImage.click();

    await this.productTitle.waitFor({ state: 'visible', timeout: 10000 });
    const text = (await this.productTitle.textContent())?.trim() ?? '';

    await this.backButton.click();
    return text;
  }

  // Increase product quantity to 2
  async incrementProductQuantity() {
  await this.quantityDropdown.waitFor({ state: 'visible', timeout: 10000 });
  await this.quantityDropdown.selectOption('2'); // this selects directly
}

  // Get the basket subtotal
  async getSubtotal(): Promise<number> {
    await this.subtotal.waitFor({ state: 'visible', timeout: 10000 });
    const text = (await this.subtotal.textContent())?.replace('£', '').trim() ?? '0';
    return parseFloat(text);
  }

  // Get the unit price of the product
  async getUnitPrice(): Promise<number> {
    await this.unitPrice.waitFor({ state: 'visible', timeout: 10000 });
    const text = (await this.unitPrice.textContent())?.replace('£', '').trim() ?? '0';
    return parseFloat(text);
  }
}