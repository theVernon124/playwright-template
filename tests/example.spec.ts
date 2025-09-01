import { test, expect } from "@playwright/test";
import { HomePage } from "../pages/HomePage";

test.describe.skip("Playwright website", () => {
  let homePage: HomePage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    await homePage.navigate();
  });

  test("has title", async () => {
    await homePage.assertTitle();
  });

  test("get started link", async ({ page }) => {
    await homePage.getStartedLink.click();
    await expect(
      page.getByRole("heading", { name: "Installation" })
    ).toBeVisible();
  });
});
