import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { products } from "../src/data/products";
test("product routes and narrow/tablet layouts", async ({ page }) => {
  for (const product of products) {
    const response = await page.request.get(`/producto/${product.slug}`);
    expect(response.status()).toBe(200);
    expect(await response.text()).toContain(product.name);
  }
  expect((await page.request.get("/producto/no-existe")).status()).toBe(404);
  for (const width of [320, 768]) {
    await page.setViewportSize({ width, height: 950 });
    for (const route of ["/", "/catalogo", "/producto/tenis-rojos"]) {
      await page.goto(route);
      expect(
        await page.evaluate(
          () => document.documentElement.scrollWidth <= window.innerWidth,
        ),
      ).toBeTruthy();
    }
  }
});
test("complete discovery and demonstration order flow", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toContainText(
    "De todo.",
  );
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
    "content",
    "noindex, nofollow",
  );
  await page
    .getByRole("textbox", { name: "Buscar productos", exact: true })
    .fill("audifonos");
  await page.getByRole("button", { name: "Buscar", exact: true }).click();
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBeTruthy();
  await expect(page.locator(".product-card")).toHaveCount(1);
  await page.locator(".product-info h3 a").click();
  await expect(
    page.getByRole("heading", { name: "Audífonos inalámbricos", exact: true }),
  ).toBeVisible();
  await page.getByRole("radio", { name: "Rojo", exact: true }).check();
  await page
    .getByRole("button", { name: "Aumentar cantidad", exact: true })
    .click();
  await page
    .getByRole("button", { name: "Agregar al carrito", exact: true })
    .click();
  await page.reload();
  await page
    .getByRole("button", { name: "Abrir carrito, 2 artículos" })
    .click();
  const dialog = page.getByRole("dialog");
  await expect(dialog).toBeVisible();
  await expect(dialog.locator(".cart-summary")).toContainText("1,700");
  await dialog.getByLabel("Destino de entrega").selectOption("Otra provincia");
  await dialog.getByLabel("Observaciones").fill("Entregar por la tarde");
  await dialog
    .getByRole("button", { name: "Revisar pedido por WhatsApp" })
    .click();
  const message = dialog.getByLabel("Mensaje de tu selección");
  await expect(message).toHaveValue(/2 × Audífonos inalámbricos \(Rojo\)/);
  await expect(message).toHaveValue(/Otra provincia/);
  await expect(message).toHaveValue(/Entregar por la tarde/);
  await expect(dialog.locator('a[href*="wa.me"]')).toHaveCount(0);
  await page.keyboard.press("Escape");
  await expect(dialog).not.toBeVisible();
  await page.getByRole("button", { name: "Activar modo oscuro" }).click();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  await page.getByRole("button", { name: "Activar modo claro" }).click();
  await page.goto("/catalogo");
  await page.getByRole("radio", { name: "Belleza", exact: true }).check();
  await expect(page.locator(".product-card")).toHaveCount(5);
  await page.getByLabel("Precio máximo").selectOption("500");
  await expect(page.locator(".product-card")).toHaveCount(2);
  await page.getByLabel("Buscar en el catálogo").fill("no-existe");
  await expect(
    page.getByRole("heading", { name: "No encontramos esa combinación" }),
  ).toBeVisible();
  expect(errors).toEqual([]);
});
test("images, layout, keyboard dialog and accessibility", async ({
  page,
}, testInfo) => {
  await page.goto("/");
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);
  expect(
    await page.evaluate(
      () => document.documentElement.scrollWidth <= window.innerWidth,
    ),
  ).toBeTruthy();
  await page.evaluate(() => {
    for (const img of document.images) img.loading = "eager";
  });
  for (const img of await page.locator("img").all()) {
    await expect
      .poll(() =>
        img.evaluate(
          (el: HTMLImageElement) => el.complete && el.naturalWidth > 0,
        ),
      )
      .toBeTruthy();
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.screenshot({
    path: testInfo.outputPath(`storecabrera-${testInfo.project.name}.png`),
    fullPage: true,
  });
  const a11y = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(a11y.violations).toEqual([]);
  await page.getByRole("button", { name: /Abrir carrito/ }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Tab");
  expect(
    await page.evaluate(() => !!document.activeElement?.closest("dialog")),
  ).toBeTruthy();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).not.toBeVisible();
  await page.goto("/producto/tenis-rojos");
  await page.getByRole("button", { name: /Ver detalle de/ }).click();
  await expect(
    page.getByRole("button", { name: /Ver detalle de/ }),
  ).toHaveAttribute("aria-pressed", "true");
  const productA11y = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa"])
    .analyze();
  expect(productA11y.violations).toEqual([]);
});
test("floating contact, social links, favorites and modal accessibility", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".main-hero button")).toHaveCount(0);
  await expect(
    page.getByRole("link", { name: /Hablar con Store Cabrera por WhatsApp/ }),
  ).toHaveAttribute("href", "https://wa.me/18495328900");
  await expect(
    page.getByRole("link", { name: /Instagram @online_store_cabrera/ }),
  ).toHaveAttribute("href", "https://www.instagram.com/online_store_cabrera/");
  await expect(
    page.getByRole("link", { name: /TikTok @online.store.cabr/ }),
  ).toHaveAttribute("href", "https://www.tiktok.com/@online.store.cabr");
  await page
    .getByRole("button", {
      name: "Guardar Audífonos inalámbricos en favoritos",
    })
    .first()
    .click();
  await page.goto("/catalogo?favoritos=1");
  await expect(page.locator(".product-card")).toHaveCount(1);
  await page.reload();
  await expect(page.locator(".product-card")).toHaveCount(1);
  await page.goto("/catalogo");
  await page.getByLabel("Ordenar productos").selectOption("low");
  await expect(page.locator(".product-info h3").first()).toHaveText(
    "Monopie para selfies",
  );
  await page
    .getByRole("button", { name: "Agregar Monopie para selfies al carrito" })
    .click();
  await page.getByRole("button", { name: "Abrir carrito, 1 artículo" }).click();
  await expect
    .poll(() =>
      page
        .locator(".cart-panel")
        .evaluate((el) => getComputedStyle(el).opacity),
    )
    .toBe("1");
  const modalA11y = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
    .analyze();
  expect(modalA11y.violations).toEqual([]);
  await page
    .getByRole("button", { name: "Revisar pedido por WhatsApp" })
    .click();
  const reviewA11y = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa"])
    .analyze();
  expect(reviewA11y.violations).toEqual([]);
  await page.keyboard.press("Escape");
  await page.getByRole("button", { name: "Activar modo oscuro" }).click();
  const darkA11y = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa"])
    .analyze();
  expect(darkA11y.violations).toEqual([]);
});
