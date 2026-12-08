import { test, expect } from "@playwright/test";
import { chooseAvaTuesday, confirmButton, versions } from "./helpers.js";

for (const [version, route] of versions) {
  test(`${version}: a confirmed booking is saved and found again after a reload`, async ({
    page,
  }) => {
    await chooseAvaTuesday(page, route);
    await confirmButton(page).click();
    await expect(page.locator("#confirm-text")).toContainText(
      "Demo booking confirmed: Ava, Tue 4:00 PM, $18",
    );
    const text = await page.locator("#confirm-text").innerText();
    const reference = text.match(/TUT-[A-Z0-9]{6}/)[0];
    await expect(page.locator("#bookings-list")).toContainText(reference);
    await expect(page.locator("#bookings-count")).toHaveText("1");

    await page.reload();
    await expect(page.locator("#bookings-list")).toContainText(reference);
    await expect(page.locator("#bookings-list")).toContainText(
      "Ava, Tue 4:00 PM, $18",
    );
    await expect(page.locator("#bookings-count")).toHaveText("1");
  });

  test(`${version}: cancelling a booking removes it and opens the time again`, async ({
    page,
  }) => {
    await chooseAvaTuesday(page, route);
    await confirmButton(page).click();
    await expect(page.locator("#bookings-list li")).toHaveCount(1);
    await page.getByRole("button", { name: /Cancel booking TUT-/ }).click();
    await expect(page.locator("#bookings-list li")).toHaveCount(0);
    await expect(page.locator("#bookings-empty")).toBeVisible();
    await expect(page.locator("#bookings-status")).toContainText("Cancelled");
    await page.reload();
    await expect(page.locator("#bookings-count")).toHaveText("0");
  });

  test(`${version}: a booked time cannot be picked again`, async ({ page }) => {
    await chooseAvaTuesday(page, route);
    await confirmButton(page).click();
    await expect(page.locator("#bookings-list li")).toHaveCount(1);
    await page.reload();
    if (route === "/") {
      await expect(
        page
          .getByRole("group", { name: "Open times for Ava" })
          .getByRole("radio"),
      ).toHaveCount(2);
    } else {
      await page.getByLabel("Subject").selectOption("Statistics");
      await page.getByRole("button", { name: "Find my tutor" }).click();
      await expect(page.getByLabel("Tue 4:00 PM")).toHaveCount(0);
      await expect(page.getByLabel("Thu 6:00 PM")).toBeVisible();
    }
  });

  test(`${version}: confirming without a time explains the problem and saves nothing`, async ({
    page,
  }) => {
    await page.goto(route);
    if (route !== "/") {
      await page.getByLabel("Subject").selectOption("Calculus I");
      await page.getByRole("button", { name: "Find my tutor" }).click();
    }
    await confirmButton(page).click();
    await expect(page.locator("#choice-error")).toBeVisible();
    await expect(page.locator("#choice-error")).toHaveText(
      "Choose a time before confirming.",
    );
    await expect(page.locator("#bookings-count")).toHaveText("0");
    await expect(page.locator("#confirm-message")).toBeHidden();
  });
}

test("Version A: price and open times are visible with every tutor before any choice", async ({
  page,
}) => {
  await page.goto("/");
  const cards = page.locator(".tutor-card");
  await expect(cards).toHaveCount(5);
  await expect(cards.first()).toContainText("$18 per session");
  await expect(
    page.getByRole("group", { name: "Open times for Ava" }).getByRole("radio"),
  ).toHaveCount(3);
  await expect(page.locator(".tutor-card", { hasText: "Elena" })).toContainText(
    "No open times right now.",
  );
  await expect(page.locator("#choice-summary")).toHaveText(
    "You have not chosen a time yet.",
  );
});

test("Version B: no price is shown until the student asks for a match", async ({
  page,
}) => {
  await page.goto("/version-b.html");
  await expect(page.locator("main")).not.toContainText("$");
  await page.getByLabel("Subject").selectOption("Calculus I");
  await page.getByRole("button", { name: "Find my tutor" }).click();
  await expect(page.locator("#match-text")).toContainText(
    "Your match for Calculus I is Ava, $18 per session.",
  );
  await expect(page.getByRole("radio", { name: /^(Tue|Thu|Sat)/ })).toHaveCount(
    3,
  );
});

test("Version B: choosing no subject explains the problem", async ({
  page,
}) => {
  await page.goto("/version-b.html");
  await page.getByRole("button", { name: "Find my tutor" }).click();
  await expect(page.locator("#subject-error")).toBeVisible();
  await expect(page.getByLabel("Subject")).toBeFocused();
  await expect(page.locator("#match-result")).toBeHidden();
});

test("Version B: a day choice with no open tutor says so and offers no booking", async ({
  page,
}) => {
  await page.goto("/version-b.html");
  await page.getByLabel("Subject").selectOption("Chemistry");
  await page.getByLabel("Weekends").check();
  await page.getByRole("button", { name: "Find my tutor" }).click();
  await expect(page.locator("#match-text")).toContainText(
    "No tutor has an open time for Chemistry on weekends right now.",
  );
  await expect(page.locator("#slot-form")).toBeHidden();
});

test("a booking made in one version shows up in the other", async ({
  page,
}) => {
  await chooseAvaTuesday(page, "/");
  await confirmButton(page).click();
  await expect(page.locator("#bookings-count")).toHaveText("1");
  await page.goto("/version-b.html");
  await expect(page.locator("#bookings-count")).toHaveText("1");
  await expect(page.locator("#bookings-list")).toContainText(
    "Ava, Tue 4:00 PM",
  );
});

test("a damaged saved booking does not break the page", async ({ page }) => {
  await page.goto("/");
  await page.evaluate(() =>
    localStorage.setItem("peerTutoringDemoBookings", "{not json"),
  );
  await page.reload();
  await expect(page.locator("#bookings-count")).toHaveText("0");
  await expect(page.locator(".tutor-card")).toHaveCount(5);
});
