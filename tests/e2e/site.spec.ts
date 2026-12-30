import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const routes = [
  "/",
  "/technology",
  "/care-program",
  "/clinicians",
  "/evidence",
  "/patients",
  "/about",
  "/team",
  "/research",
  "/contact",
  "/privacy",
  "/legal",
  "/accessibility",
];

test("primary routes have a single heading and resolve", async ({ page }) => {
  for (const route of routes) {
    const response = await page.goto(route);
    expect(response?.status(), route).toBe(200);
    await expect(page.locator("main h1")).toHaveCount(1);
  }
  const missing = await page.goto("/missing-page");
  expect(missing?.status()).toBe(404);
});

test("mobile menu works by keyboard and restores focus", async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  const toggle = page.getByRole("button", { name: "Open menu" });
  await toggle.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("navigation", { name: "Mobile" })).toBeVisible();
  await expect(
    page.getByRole("button", { name: "Close menu" }),
  ).toHaveAttribute("aria-expanded", "true");
  await page.keyboard.press("Escape");
  await expect(page.getByRole("navigation", { name: "Mobile" })).toBeHidden();
  await expect(toggle).toBeFocused();
});

test("contact is honest while delivery is disabled", async ({ page }) => {
  await page.goto("/contact?intent=demo");
  await expect(
    page.getByText("Online inquiries are not enabled yet."),
  ).toBeVisible();
  await expect(page.locator("form")).toHaveCount(0);
});

test("homepage has no serious axe findings or horizontal overflow", async ({
  page,
}) => {
  for (const width of [320, 390, 768, 1024, 1440, 1920]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        Array.from(document.images, (image) => {
          image.loading = "eager";
          return image.decode();
        }),
      );
      document.getAnimations().forEach((animation) => animation.finish());
    });
    const overflow = await page.evaluate(() => ({
      extra:
        document.documentElement.scrollWidth -
        document.documentElement.clientWidth,
      elements: [...document.querySelectorAll("body *")]
        .filter(
          (element) => element.getBoundingClientRect().right > innerWidth + 1,
        )
        .slice(0, 6)
        .map(
          (element) => `${element.tagName.toLowerCase()}.${element.className}`,
        ),
    }));
    expect(
      overflow.extra,
      `horizontal overflow at ${width}px: ${overflow.elements.join(", ")}`,
    ).toBe(0);
    if ([390, 768, 1440].includes(width))
      await page.screenshot({
        path: `screenshots/home-${width}.png`,
        fullPage: true,
      });
  }
  const results = await new AxeBuilder({ page })
    .withTags(["wcag2a", "wcag2aa", "wcag21aa", "wcag22aa"])
    .analyze();
  expect(
    results.violations.filter(
      (v) => v.impact === "critical" || v.impact === "serious",
    ),
  ).toEqual([]);
});

test("art controls respect reduced motion and care stages expand", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  const play = page.getByRole("button", { name: "Play animation" });
  await play.click();
  await page.getByRole("button", { name: "Pause animation" }).click();
  await page.getByRole("button", { name: "Next artwork" }).click();
  await expect(page.locator(".field figcaption")).toContainText("Resonance");
  await page.getByRole("button", { name: "Previous artwork" }).click();
  await expect(page.locator("figcaption")).toContainText("Listening");
  await page.locator("summary").nth(1).click();
  await expect(page.locator("details[open]")).toHaveCount(1);
  await expect(
    page.getByText(
      "The clinician reviews possible sound plans with the patient",
    ),
  ).toBeVisible();
});

test("the proposed record and research questions can be explored by keyboard", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("console", (message) => {
    if (message.type() === "error") errors.push(message.text());
  });
  page.on("pageerror", (error) => errors.push(error.message));
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  for (const [button, heading] of [
    ["Plan review", "What did we agree on?"],
    ["Follow-up", "What has changed?"],
    ["Usability", "Can a clinician find the reason behind a plan?"],
    ["Clinical value", "Which changes matter to the person receiving care?"],
  ]) {
    const choice = page.getByRole("button", { name: button, exact: true });
    await choice.press("Enter");
    await expect(choice).toHaveAttribute("aria-pressed", "true");
    await expect(page.getByRole("heading", { name: heading })).toBeVisible();
  }
  await page.getByText("Can I use HermoHealth today?").click();
  await expect(
    page.getByText(/HermoHealth is still in development/),
  ).toBeVisible();
  expect(errors).toEqual([]);
});
test("workspace opens at the relevant visit and resets its context", async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 780 });
  for (const [route, label] of [
    ["technology", "First visit"],
    ["clinicians", "Plan review"],
    ["care-program", "Follow-up"],
  ]) {
    await page.goto("/" + route);
    await expect(
      page.getByRole("button", { name: label, exact: true }),
    ).toHaveAttribute("aria-pressed", "true");
    await page.getByRole("button", { name: "Show context" }).click();
    await expect(page.locator(".context-note")).toBeVisible();
    await page
      .getByRole("button", { name: /Next visit|Restart preview/ })
      .click();
    await expect(page.locator(".context-note")).toHaveCount(0);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(320);
  }
  await expect(
    page.getByRole("button", { name: "First visit" }),
  ).toHaveAttribute("aria-pressed", "true");
  await page.goto("/patients");
  await expect(page.locator(".field canvas")).toBeVisible();
});

test("care notes, agenda selection and study outline stay in sync", async ({
  page,
}) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto("/");
  await page.getByRole("button", { name: "Preview Follow up" }).click();
  await expect(page.locator("#program details[open]")).toContainText(
    "Return to the previous plan",
  );
  await page.locator("#program summary").nth(1).click();
  await expect(page.locator(".path-note")).toContainText(
    "The clinician kept work and home separate",
  );
  await page.getByRole("checkbox", { name: /Work meetings/ }).uncheck();
  const agenda = page.getByRole("button", { name: /Preview agenda/ });
  await expect(agenda).toBeDisabled();
  await page.getByRole("checkbox", { name: /Evenings at home/ }).check();
  await agenda.click();
  await expect(page.locator(".agenda li")).toHaveCount(1);
  await expect(page.locator(".agenda")).toContainText("evening plan");
  await page.getByRole("button", { name: "Reset", exact: true }).click();
  await expect(
    page.getByRole("checkbox", { name: /Work meetings/ }),
  ).toBeChecked();
  await page.getByRole("button", { name: /Explore study outline/ }).click();
  await page.getByRole("button", { name: "Review", exact: true }).click();
  await expect(page.locator(".protocol")).toContainText("sources of variation");
  await page.getByRole("button", { name: "Usability" }).click();
  await expect(page.locator(".protocol")).toContainText("fictional case");
  await expect(page.getByRole("button", { name: "Prepare" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
});

test("research artwork morphs in place and reduced motion keeps visit changes immediate", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  const art = page.locator(".etching ellipse").nth(10);
  const before = await art.evaluate((el) => getComputedStyle(el).transform);
  await page.getByRole("button", { name: "Usability" }).click();
  await expect
    .poll(() =>
      art.evaluate((el) =>
        el
          .getAnimations()
          .some(
            (a) =>
              a instanceof CSSTransition &&
              a.transitionProperty === "transform",
          ),
      ),
    )
    .toBe(true);
  await art.evaluate(async (el) => {
    await Promise.all(el.getAnimations().map((a) => a.finished));
  });
  expect(await art.evaluate((el) => getComputedStyle(el).transform)).not.toBe(
    before,
  );

  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.getByRole("button", { name: "Plan review", exact: true }).click();
  await expect(
    page.getByRole("heading", { name: "What did we agree on?" }),
  ).toBeVisible();
  expect(
    await page
      .locator("#workspace")
      .evaluate((el) => el.getAnimations({ subtree: true }).length),
  ).toBe(0);
});

test("acoustic details follow scroll in both directions and respect reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/");
  await page
    .locator(".orbit-mark")
    .evaluate((el) =>
      el.scrollIntoView({ block: "center", behavior: "instant" }),
    );
  const mark = page.locator(".orbit-mark circle").first();
  const transform = () => mark.evaluate((el) => getComputedStyle(el).transform);
  const settled = () =>
    expect
      .poll(() =>
        mark.evaluate((el) =>
          Math.abs(
            parseFloat(getComputedStyle(el).getPropertyValue("--phase")) -
              window.scrollY / 85,
          ),
        ),
      )
      .toBeLessThan(0.001);
  await settled();
  const initial = await transform();
  await page.mouse.wheel(0, 135);
  await expect.poll(transform).not.toBe(initial);
  await settled();
  await page.mouse.wheel(0, -135);
  await expect.poll(transform).toBe(initial);
  await page.emulateMedia({ reducedMotion: "reduce" });
  const still = await transform();
  await page.mouse.wheel(0, 110);
  await expect.poll(() => page.evaluate(() => scrollY)).toBeGreaterThan(0);
  expect(await transform()).toBe(still);
});
