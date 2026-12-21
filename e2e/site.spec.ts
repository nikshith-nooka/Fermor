import { expect, test } from "@playwright/test";
import { NOT_PAGES, PAGES } from "../src/lib/pages";
import { hydrated } from "./hydrated";

const FOOTER = "Assignment project, not affiliated with Fermor";

for (const p of PAGES) {
  test(`deep link ${p.path} opens its own page, no console errors`, async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
    page.on("pageerror", (e) => errors.push(e.message));
    const res = await page.goto(p.path);
    expect(res?.status()).toBe(200);
    await expect(page).toHaveTitle(p.title);
    await expect(page.locator('meta[name="description"]')).toHaveAttribute("content", p.description);
    await expect(page.getByText(FOOTER)).toBeVisible();
    await page.reload();
    await expect(page).toHaveTitle(p.title);
    expect(errors).toEqual([]);
  });
}

for (const path of NOT_PAGES) {
  test(`${path} is a 404`, async ({ page }) => {
    const res = await page.goto(path);
    expect(res?.status()).toBe(404);
    await expect(page.getByRole("heading", { name: "There’s nothing on this page" })).toBeVisible();
  });
}

test("no fake sign-up, store or submit buttons", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByText(/sign in|log in|password|app store|google play/i)).toHaveCount(0);
  await expect(page.locator("form, button[type=submit]")).toHaveCount(0);
  await expect(page.getByText("Demo: there is no app or sign-up here")).toBeVisible();
});

test("the Health Score responds to the sliders", async ({ page }) => {
  await page.goto("/");
  await hydrated(page);
  const invest = page.getByLabel("SIPs and savings each month");
  await invest.fill("0");
  await expect(page.getByText("Your next step")).toBeVisible();
  await expect(page.locator("#health-check")).toContainText("0% of take-home");
});

test("menu links change the address", async ({ page }) => {
  await page.goto("/privacy");
  const menu = page.getByRole("button", { name: "Menu" });
  if (await menu.isVisible()) await menu.click();
  await page.getByRole("link", { name: /^Try the score$/ }).first().click();
  await expect(page).toHaveURL(/\/#health-check$/);
  await page.getByRole("navigation", { name: "This project" }).getByRole("link", { name: "About" }).click();
  await expect(page).toHaveURL(/\/about$/);
  await expect(page.getByRole("heading", { level: 1, name: "About this project" })).toBeVisible();
});
