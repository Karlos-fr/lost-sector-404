import { expect, test } from "@playwright/test";

test("charge la fondation Lost Sector 404", async ({ page }) => {
  await page.goto("/");

  await expect(page).toHaveTitle("Lost Sector 404");
  await expect(page.getByRole("heading", { name: "Lost Sector 404" })).toBeVisible();

  const canvas = page.getByLabel("Zone du mini-jeu Lost Sector 404");
  await expect(canvas).toBeVisible();
  await expect(canvas).toHaveJSProperty("width", 416);
  await expect(canvas).toHaveJSProperty("height", 208);
});
