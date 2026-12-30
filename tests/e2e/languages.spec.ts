import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { langs, pageKeys } from "../../src/content/types";
import { barePath, href } from "../../src/lib/i18n";

const paths = ["/", "/team", ...pageKeys.map((key) => `/${key}`)];

for (const lang of langs) {
  test(`${lang}: every page resolves, fits and passes axe`, async ({ page }) => {
    test.setTimeout(150_000);
    await page.emulateMedia({ reducedMotion: "reduce" });
    const errors: string[] = [];
    page.on("console", (m) => { if (m.type() === "error") errors.push(`${page.url()} ${m.text()}`); });
    page.on("pageerror", (error) => errors.push(`${page.url()} ${error.message}`));
    for (const path of paths) {
      const url = href(lang, path);
      await page.setViewportSize({ width: 1440, height: 900 });
      const response = await page.goto(url);
      expect(response?.status(), url).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", lang);
      await expect(page.locator("main h1")).toHaveCount(1);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", new RegExp(`hermohealth\\.com${url === "/" ? "/?" : url}$`));
      await expect(page.locator('link[rel="alternate"][hreflang]')).toHaveCount(langs.length + 1);
      await expect(page.locator('footer a[href="https://www.ashavid.ca"]')).toHaveCount(1);
      const { violations } = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"]).analyze();
      expect(violations.map((v) => `${url} ${v.id} ${v.nodes[0].target}`)).toEqual([]);
      for (const width of [1920, 1280, 1241, 1024, 768, 390, 320]) {
        await page.setViewportSize({ width, height: 900 });
        const extra = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        expect(extra, `${url} overflows at ${width}px`).toBe(0);
      }
    }
    expect(errors).toEqual([]);
  });
}

test("internal links work in every language and stay in it", async ({ page, request }) => {
  const seen = new Set<string>();
  for (const lang of langs)
    for (const path of paths) {
      await page.goto(href(lang, path));
      const links = await page.locator('a[href^="/"]:not([hreflang])').evaluateAll((all) => all.map((a) => a.getAttribute("href")!));
      for (const link of links) {
        const clean = link.split("#")[0];
        expect(href(lang, barePath(clean)), `${link} on ${lang}${path}`).toBe(clean);
        seen.add(clean);
      }
    }
  for (const link of seen) expect((await request.get(link)).status(), link).toBe(200);
  expect(seen.size).toBe(langs.length * paths.length);
});

test("the language switch keeps the page, and /en has one address", async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/team");
  await page.locator(".language-menu button").click();
  await page.locator(".language-menu").getByRole("link", { name: "Suomi" }).click();
  await expect(page).toHaveURL(/\/fi\/team$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "fi");
  await page.locator(".language-menu button").click();
  await page.locator(".language-menu").getByRole("link", { name: "English" }).click();
  await expect(page).toHaveURL(/[^n]\/team$/);
  await page.goto("/en/team");
  await expect(page).toHaveURL(/\d\/team$/);
});

test("unknown addresses return 404 in the visitor's language", async ({ page }) => {
  for (const [url, lang] of [["/missing-page", "en"], ["/a/b/c", "en"], ["/fi/puuttuu", "fi"], ["/de/x/y", "de"]]) {
    expect((await page.goto(url))?.status(), url).toBe(404);
    await expect(page.locator("html")).toHaveAttribute("lang", lang);
    await expect(page.locator("main h1")).toHaveCount(1);
  }
});
