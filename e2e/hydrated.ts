import type { Page } from "@playwright/test";

/** Wait until React has hydrated the sliders: before that, a changed value is reset by hydration (slow CI WebKit). */
export const hydrated = (page: Page) =>
  page.waitForFunction(() => {
    const el = document.querySelector("input[type=range]");
    return !!el && Object.keys(el).some((k) => k.startsWith("__reactProps"));
  });
