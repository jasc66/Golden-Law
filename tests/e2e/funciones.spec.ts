import { expect, test } from "@playwright/test";

test("resultados, cifras y testimonios apagados por defecto", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("#cifras")).toHaveCount(0);
  await expect(page.locator("#resultados")).toHaveCount(0);
  await expect(page.getByRole("link", { name: "Resultados", exact: true })).toHaveCount(0);
  const res = await page.goto("/resultados");
  expect(res?.status()).toBe(404);
});

test("el sitemap no lista páginas apagadas", async ({ request }) => {
  const xml = await (await request.get("/sitemap.xml")).text();
  expect(xml).not.toContain("/resultados");
});
