import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Page } from "@playwright/test";

const axe = async (page: Page) => {
  const { violations } = await new AxeBuilder({ page }).include("#agendar").withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
  expect(violations.flatMap((v) => v.nodes.map((n) => `${v.id} · ${n.target.join(" ")}`))).toEqual([]);
};

test("formulario por pasos: de punta a punta con validación, resumen y envío", async ({ page }) => {
  await page.goto("/contacto");
  const form = page.locator("#agendar");
  await expect(form.getByRole("heading", { name: /Paso 1 de 4/ })).toBeVisible();
  await axe(page);

  // Paso 1 sin respuestas: se anuncian los errores y no avanza
  await form.getByRole("button", { name: "Continuar" }).click();
  await expect(form.getByRole("alert")).toContainText("Elija un tema");
  await form.getByRole("radio", { name: "Derecho laboral" }).check();
  await form.getByRole("radio", { name: "En las próximas semanas" }).check();
  await form.getByRole("button", { name: "Continuar" }).click();

  // Paso 2: preguntas del área, el foco va al título del paso
  await expect(form.getByRole("heading", { name: /Paso 2 de 4/ })).toBeFocused();
  await axe(page);
  await form.getByRole("button", { name: "Continuar" }).click();
  await expect(form.getByRole("alert")).toContainText("Revise las respuestas");
  await form.getByRole("radio", { name: "Empresa" }).check();
  await form.getByRole("button", { name: "Continuar" }).click();

  // Paso 3: datos de contacto y consentimiento
  await expect(form.getByRole("heading", { name: /Paso 3 de 4/ })).toBeFocused();
  await expect(form.getByText("No envíe documentos ni detalles confidenciales")).toBeVisible();
  await axe(page);
  await form.getByLabel("Nombre completo").fill("Persona de prueba");
  await form.getByLabel("Teléfono o correo").fill("prueba@ejemplo.com");
  await form.getByRole("radio", { name: "WhatsApp" }).check();
  await form.getByLabel(/Cuéntenos su situación/).fill("Necesito revisar el reglamento interno.");
  await form.getByRole("checkbox").check();
  await form.getByRole("button", { name: "Continuar" }).click();
  await expect(form.getByRole("alert")).toContainText("no coincide");
  await form.getByRole("radio", { name: "Correo" }).check();
  await form.getByRole("button", { name: "Continuar" }).click();

  // Paso 4: resumen; la URL nunca lleva datos personales
  await expect(form.getByRole("heading", { name: /Paso 4 de 4/ })).toBeFocused();
  await expect(form.getByText("Derecho laboral · En las próximas semanas")).toBeVisible();
  await expect(form.getByText("¿Consulta como persona trabajadora o como empresa?: Empresa")).toBeVisible();
  await axe(page);
  expect(page.url()).not.toContain("prueba");

  await page.waitForTimeout(3000); // el servidor descarta envíos casi instantáneos
  await form.getByRole("button", { name: "Enviar consulta" }).click();
  await expect(form.getByRole("status").filter({ hasText: "Gracias" })).toBeFocused();
  await expect(form).toContainText("Esta es una demostración");
});

test("formulario por pasos: «Corregir» vuelve al paso y conserva los datos", async ({ page }) => {
  await page.goto("/areas/derecho-inmobiliario");
  const form = page.locator("#consulta");
  await expect(form.getByRole("radio", { name: "Derecho inmobiliario" })).toBeChecked();
  await form.getByRole("radio", { name: "Solo quiero informarme" }).check();
  await form.getByRole("button", { name: "Continuar" }).click();
  await form.getByRole("radio", { name: "Compra" }).check();
  await form.getByLabel(/provincia o ciudad/).fill("Heredia");
  await form.getByRole("button", { name: "Continuar" }).click();
  await expect(form.getByRole("heading", { name: /Paso 3 de 4/ })).toBeVisible();
  await form.getByLabel("Nombre completo").fill("Persona de prueba");
  await form.getByLabel("Teléfono o correo").fill("+506 8888-0000");
  await form.getByRole("radio", { name: "Llamada" }).check();
  await form.getByLabel(/Cuéntenos su situación/).fill("Quiero comprar una casa y revisar la finca.");
  await form.getByRole("checkbox").check();
  await form.getByRole("button", { name: "Continuar" }).click();
  expect(await form.getByRole("alert").allTextContents()).toEqual([]);
  await expect(form.getByRole("heading", { name: /Paso 4 de 4/ })).toBeVisible();
  const resumen = await form.locator("dl").innerText();
  const botones = await form.locator("dl button").evaluateAll((els) => els.map((e) => e.textContent));
  const nombres = await form.locator("dl button").evaluateAll((els) => els.map((e) => (e as HTMLElement).innerText + " | " + e.getAttribute("aria-label")));
  expect({ resumen, botones, nombres }).toEqual({});
  await form.getByRole("button", { name: /Corregir: Detalles/ }).click();
  await expect(form.getByLabel(/provincia o ciudad/)).toHaveValue("Heredia");
});
