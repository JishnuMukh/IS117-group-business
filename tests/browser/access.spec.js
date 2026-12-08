import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { confirmButton, versions } from "./helpers.js";

for (const [version, route] of versions) {
  test(`${version}: the demo is labeled and the saved data is not personal`, async ({
    page,
  }) => {
    await page.goto(route);
    await expect(page.locator(".demo-notice")).toContainText("Demo only.");
    await expect(page.locator(".demo-notice")).toContainText(
      "Nothing is sent and nothing is paid",
    );
    await expect(
      page.locator("input[type=text], input[type=email], input[type=tel]"),
    ).toHaveCount(0);
  });

  test(`${version}: keyboard only, a visitor can reach the content, choose a time and confirm`, async ({
    page,
  }) => {
    await page.goto(route);
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: /skip/i })).toBeFocused();
    await page.keyboard.press("Enter");
    if (route === "/") {
      await page.getByLabel("Subject for your session").focus();
      await page.keyboard.press("ArrowDown");
      await expect(page.getByLabel("Subject for your session")).toHaveValue(
        "Biology",
      );
      await page
        .getByRole("group", { name: "Open times for Chloe" })
        .getByLabel("Wed 4:00 PM")
        .focus();
      await page.keyboard.press("Space");
      await expect(page.locator("#choice-summary")).toContainText(
        "Chloe (Biology), Wed 4:00 PM, $16",
      );
    } else {
      await page.getByLabel("Subject").focus();
      await page.keyboard.press("ArrowDown");
      const subject = await page.getByLabel("Subject").inputValue();
      expect(subject).not.toBe("");
      await page.getByRole("button", { name: "Find my tutor" }).focus();
      await page.keyboard.press("Enter");
      await expect(page.locator("#match-heading")).toBeFocused();
      await page
        .getByRole("radio", { name: /^(Mon|Tue|Wed|Thu|Fri|Sat)/ })
        .first()
        .focus();
      await page.keyboard.press("Space");
    }
    await confirmButton(page).focus();
    await page.keyboard.press("Enter");
    await expect(page.locator("#bookings-count")).toHaveText("1");
  });

  test(`${version}: on a phone-sized screen nothing runs off the side and the controls are big enough`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto(route);
    const widths = await page.evaluate(() => ({
      scroll: document.documentElement.scrollWidth,
      client: document.documentElement.clientWidth,
    }));
    expect(widths.scroll).toBeLessThanOrEqual(widths.client);
    const heights = await page
      .locator("button, select, .slot-option, .choice-option")
      .evaluateAll((items) =>
        items
          .filter((item) => item.getBoundingClientRect().height > 0)
          .map((item) => item.getBoundingClientRect().height),
      );
    expect(heights.length).toBeGreaterThan(0);
    for (const height of heights) expect(height).toBeGreaterThanOrEqual(44);
  });

  test(`${version}: has no automatically detectable accessibility problems`, async ({
    page,
  }) => {
    await page.goto(route);
    const results = await new AxeBuilder({ page }).analyze();
    expect(results.violations).toEqual([]);
  });
}
