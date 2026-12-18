import { expect, test } from "@playwright/test";

test("home page renders", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle(/CircleTake/);
});

test("brand wiring: logo, Runway credit, icons, manifest", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.getByRole("link", { name: "CircleTake home" })).toBeVisible();
  const runway = page.getByRole("link", { name: "Powered by Runway" });
  await expect(runway).toBeVisible();
  await expect(runway).toHaveAttribute("href", "https://runway.com");

  await expect(page.locator('link[rel="icon"][type="image/svg+xml"]')).toHaveCount(1);
  await expect(page.locator('link[rel="apple-touch-icon"]')).toHaveCount(1);
  await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);

  const manifest = await request.get("/manifest.webmanifest");
  expect(manifest.ok()).toBe(true);
  const body = (await manifest.json()) as { icons: { src: string }[] };
  for (const icon of body.icons) {
    expect((await request.get(icon.src)).ok(), icon.src).toBe(true);
  }
});
