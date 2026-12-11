import { expect, test } from "@playwright/test";

test.describe("Text Tech Ai innovations — Public & Auth Flows", () => {
  test("home page renders original hero, brand links, and genie widget", async ({ page }) => {
    await page.goto("/");
    await expect(page).toHaveTitle(/Text Tech Ai innovations/);
    await expect(page.getByRole("link", { name: "Start a Project" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Open the Text Tech assistant" })).toBeVisible();
  });

  test("services, products, and language-ai pages load cleanly", async ({ page }) => {
    await page.goto("/services/");
    await expect(page.locator("h1")).toContainText("Technology services");

    await page.goto("/products/martbook-ledger/");
    await expect(page.locator("h1")).toContainText("MartBook");

    await page.goto("/language-ai/");
    await expect(page.locator("h1")).toContainText(/Language|Sindhi/i);
  });

  test("blog filtering and article detail render cleanly", async ({ page }) => {
    await page.goto("/blog/");
    await expect(page.locator(".tt-bcard")).toHaveCount(7);
    await page.goto("/blog/cleaning-sindhi-text-corpus-before-training-tokenizer/");
    await expect(page.locator("h1")).toContainText("Sindhi text corpus");
  });

  test("auth routes render and protected /account redirects unauthenticated visitors", async ({ page }) => {
    await page.goto("/login/");
    await expect(page.getByRole("heading", { name: /Sign in/i })).toBeVisible();

    await page.goto("/account/");
    await expect(page).toHaveURL(/\/login\//);
  });
});
