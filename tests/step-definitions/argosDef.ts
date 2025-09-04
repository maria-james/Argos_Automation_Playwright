import { Given, When, Then, After } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { chromium, Browser, Page } from 'playwright';
import { HomePage } from '../pages/HomePage';
import { SearchResultPage } from '../pages/SearchResultPage';
import { BasketPage } from '../pages/BasketPage';
  

let browser: Browser;
let page: Page;
let homePage: HomePage;
let searchPage: SearchResultPage;
let basketPage: BasketPage;
let searchItem: string;

const url = 'https://www.argos.co.uk/';

Given('I navigate to Argos website', { timeout: 20000 }, async () => {
  browser = await chromium.launch({ headless: false });
  const context = await browser.newContext({
  viewport: null // null makes it use the full screen size
});
  page = await context.newPage();
  await page.goto(url); 
  homePage = new HomePage(page);
  searchPage = new SearchResultPage(page);
  await homePage.acceptCookiesIfPresent();
});

When('I search for {string}', async (product: string) => {
  searchItem = product;
  await homePage.searchInputField(product);
  await homePage.clickSearchButton();
});

Then('I should see search results for {string}', async (product: string) => {
  const resultsHeader = await searchPage.getResultsHeader();
  expect(resultsHeader.toLowerCase()).toContain(product.toLowerCase());
});

When('I add the first product to the basket', { timeout: 20000 }, async () => {
  await searchPage.addFirstProductToTrolley();
});

Then('the product should be visible in the basket',{ timeout: 20000 }, async () => {
  basketPage = new BasketPage(page);
  const productName = await basketPage.getProductNameInBasket();
  expect(productName).toContain('Lenovo IdeaPad');
});

When('I increase the product quantity to 2',{ timeout: 20000 }, async () => {
  basketPage = new BasketPage(page);
  await basketPage.incrementProductQuantity();
});

Then('the basket subtotal should be updated correctly', async () => {
  const unitPrice = await basketPage.getUnitPrice();
  const expectedSubtotal = unitPrice * 2;
  const actualSubtotal = await basketPage.getSubtotal();
  expect(actualSubtotal).toBeCloseTo(expectedSubtotal, 2);
});

After(async () => {
  await browser.close();
});