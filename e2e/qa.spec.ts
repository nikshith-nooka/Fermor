import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { PAGES } from "../src/lib/pages";
import { REPORT_URL } from "../src/lib/help";
import { hydrated } from "./hydrated";

const ROUTES = [...PAGES.map((p) => p.path), "/no-such-page"];

for (const path of ROUTES) {
  for (const colorScheme of ["light", "dark"] as const) {
    test(`axe ${path} (${colorScheme}): no serious or critical issues, no sideways scroll`, async ({ page }) => {
      await page.emulateMedia({ colorScheme });
      await page.goto(path);
      const { violations } = await new AxeBuilder({ page }).analyze();
      const bad = violations.filter((v) => v.impact === "serious" || v.impact === "critical");
      expect(bad.map((v) => `${v.id} (${v.nodes.length})`)).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBeLessThanOrEqual(0);
    });
  }
}

test("help box: empty, answered, off-topic, pasted script, long input", async ({ page }) => {
  const dialogs: string[] = [];
  page.on("dialog", (d) => (dialogs.push(d.message()), d.dismiss()));
  await page.goto("/about");
  const box = page.getByLabel("Your question about this site");
  const ask = async (q: string) => (await box.fill(q), await page.getByRole("button", { name: "Ask" }).click());
  await ask("");
  await expect(page.getByRole("alert").filter({ hasText: "Type a question about this site first" })).toBeVisible();
  await ask("Do you store my data?");
  await expect(page.locator(".answer")).toContainText("Nothing is sent or saved");
  await expect(page.getByRole("link", { name: "Report a problem" })).toHaveAttribute("href", REPORT_URL);
  for (const q of ["What is the weather today?", "यह साइट क्या है", "ఈ సైట్ ఏమిటి", "🤒🤢😷", "<script>alert(1)</script><img src=x onerror=alert(2)>"]) {
    await ask(q);
    await expect(page.getByText("No answer for that in this site’s text")).toBeVisible();
  }
  await box.fill("x".repeat(5000));
  expect((await box.inputValue()).length).toBe(300);
  expect(dialogs).toEqual([]);
});

test("offline after loading: the score, the forecast and the help box still work", async ({ page, context }) => {
  await page.goto("/about");
  await context.setOffline(true);
  await page.getByLabel("Your question about this site").fill("Does it work offline?");
  await page.getByRole("button", { name: "Ask" }).click();
  await expect(page.locator(".answer")).toContainText("without a connection");
  await context.setOffline(false);
  await page.goto("/");
  await hydrated(page);
  await context.setOffline(true);
  await page.getByLabel("SIPs and savings each month").fill("0");
  await expect(page.locator("#health-check")).toContainText("0% of take-home");
  await page.getByLabel("Monthly SIP").fill("50000");
  await expect(page.locator("#grow")).toContainText("₹50,000");
  await context.setOffline(false);
});

test("keyboard: the first Tab is the skip link, and it moves focus to the content", async ({ page, browserName, isMobile }) => {
  test.skip(isMobile, "no hardware keyboard on phones and tablets");
  await page.goto("/");
  await page.keyboard.press(browserName === "webkit" ? "Alt+Tab" : "Tab");
  const skip = page.getByRole("link", { name: "Skip to content" });
  await expect(skip).toBeFocused();
  await expect(skip).toBeInViewport();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#main$/);
});

for (const path of ["/", "/about", "/no-such-page"]) {
  test(`visual ${path}`, async ({ page, browserName }, info) => {
    test.skip(process.platform !== "linux" || browserName !== "chromium" || !/pixel-7|1366x768/.test(info.project.name), "Linux Chromium baselines, two sizes");
    await page.goto(path);
    await page.evaluate(() => document.fonts.ready);
    await expect(page).toHaveScreenshot(`${path.slice(1) || "home"}.png`);
  });
}

test("in-app navigation between pages raises no CSP or console errors", async ({ page }) => {
  const errors: string[] = [];
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/privacy");
  await page.waitForLoadState("networkidle");
  for (const [name, url] of [["About", /\/about$/], ["Privacy", /\/privacy$/]] as const) {
    await page.getByRole("navigation", { name: "This project" }).getByRole("link", { name }).click();
    await expect(page).toHaveURL(url);
  }
  await page.getByRole("link", { name: "Fermor", exact: true }).first().click();
  await expect(page).toHaveURL(/\/$/);
  await page.getByLabel("Monthly SIP").fill("50000");
  await expect(page.locator("#grow")).toContainText("₹50,000");
  expect(errors).toEqual([]);
});
