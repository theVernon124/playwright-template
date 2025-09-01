import { Page, Locator, expect } from "@playwright/test";

export class HomePage {
  readonly page: Page;
  readonly getStartedLink: Locator;
  readonly title: RegExp;

  constructor(page: Page) {
    this.page = page;
    this.getStartedLink = page.getByRole("link", { name: "Get started" });
    this.title = /Playwright/;
  }

  async navigate() {
    await this.page.goto("https://playwright.dev/");
  }

  async assertTitle() {
    await expect(this.page).toHaveTitle(this.title);
  }
}
