import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { articleKeys } from "../../src/content/articles/meta";
import { langs, pageKeys } from "../../src/content/types";
import { barePath, href } from "../../src/lib/i18n";

const paths = ["/", "/team", ...pageKeys.map((key) => `/${key}`), "/articles", ...articleKeys.map((key) => `/articles/${key}`)];

for (const lang of langs) {
  test(`${lang}: every page resolves, fits and passes axe`, async ({ page }) => {
    test.setTimeout(400_000);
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
  test.setTimeout(300_000);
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

test("the home page shows three random articles", async ({ page }) => {
  const shown = page.locator(".random-three li:visible h3");
  const draws = new Set<string>();
  for (let i = 0; i < 5; i++) {
    await page.goto("/");
    await expect(shown).toHaveCount(3);
    draws.add((await shown.allTextContents()).join());
  }
  expect(draws.size).toBeGreaterThan(1);
  const before = await shown.allTextContents();
  await page.getByRole("button", { name: "Show three others" }).click();
  await expect(shown).toHaveCount(3);
  for (const title of await shown.allTextContents()) expect(before).not.toContain(title);
  await page.goto("/team");
  await page.locator(".site-header .brand").click();
  await expect(shown).toHaveCount(3);
});

test("articles carry structured data, and llms.txt lists them", async ({ page, request }) => {
  await page.goto("/fi/articles/safe-listening");
  const data = (await page.locator('main script[type="application/ld+json"]').allTextContents()).map((text) => JSON.parse(text));
  const article = data[0]["@graph"].find((node: { "@type": string }) => node["@type"] === "Article");
  expect(article.inLanguage).toBe("fi");
  expect(article.author["@id"]).toMatch(/#organization$/);
  expect(article.citation.length).toBeGreaterThan(0);
  const index = await (await request.get("/llms.txt")).text();
  for (const key of articleKeys) expect(index).toContain(`/articles/${key})`);
});

test("the product section puts the chosen screen in the laptop", async ({ page }) => {
  await page.goto("/");
  const tabs = page.locator(".show-tabs button");
  await expect(tabs).toHaveCount(4);
  await expect(page.locator('.show-screen[data-place="0"] > img')).toHaveAttribute("src", /audiogram/);
  await tabs.nth(2).click();
  await expect(tabs.nth(2)).toHaveAttribute("aria-pressed", "true");
  await expect(page.locator('.show-screen[data-place="0"] > img')).toHaveAttribute("src", /radar/);
});

test("a team photo never stands alone outside the team page", async ({ page }) => {
  for (const [path, photos] of [["/", 4], ["/about", 4], ["/evidence", 0], ["/research", 0], ["/clinicians", 0], ["/contact", 0]] as const) {
    await page.goto(path);
    await expect(page.locator('main img[src*="team"]')).toHaveCount(photos);
    await expect(page.locator("main")).toContainText("Dr. Hamid Jalilvand");
  }
});

test("the product screens change with the scroll and stand still with reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const show = page.locator(".show");
  const front = page.locator('.show-screen[data-place="0"] > img');
  for (const [part, name] of [[0.1, "audiogram"], [0.35, "scanner"], [0.6, "radar"], [0.9, "zen"], [0.35, "scanner"]] as const) {
    await show.evaluate((node, p) => {
      const box = node.getBoundingClientRect();
      scrollTo({ top: scrollY + box.top + p * (box.height - innerHeight), behavior: "instant" });
    }, part);
    await expect(front).toHaveAttribute("src", new RegExp(name));
    await expect(page.locator(".show-stage")).toBeInViewport({ ratio: 0.95 });
    await expect(page.locator(".show-tabs")).toBeInViewport({ ratio: 0.95 });
  }
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.reload();
  expect(await show.evaluate((node) => node.clientHeight / innerHeight)).toBeLessThan(2);
  await expect(page.locator(".live")).toHaveCount(0);
  await expect(page.locator(".wait")).toHaveCount(0);
});

test("everything that slides in ends up visible", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  for (const path of ["/", "/care-program", "/team", "/fi/evidence"]) {
    await page.goto(path);
    await expect.poll(() => page.locator(".wait").count()).toBeGreaterThan(0);
    await page.evaluate(async () => {
      for (let y = 0; y < document.documentElement.scrollHeight; y += innerHeight * 0.7) {
        scrollTo({ top: y, behavior: "instant" });
        await new Promise((done) => setTimeout(done, 80));
      }
    });
    await expect(page.locator(".wait")).toHaveCount(0);
  }
});
