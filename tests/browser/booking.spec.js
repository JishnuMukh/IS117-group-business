import { test, expect } from "@playwright/test";
import { chooseAvaTuesday, confirmButton, versions } from "./helpers.js";

for (const [version, route] of versions) {
  test(`${version}: a confirmed booking is saved and found again after a reload`, async ({
    page,
  }) => {
    await chooseAvaTuesday(page, route);
    await confirmButton(page).click();
    await expect(page.locator("#confirm-text")).toContainText(
      "Demo booking confirmed: Ava (Statistics), Tue 4:00 PM, $18",
    );
    const text = await page.locator("#confirm-text").innerText();
    const reference = text.match(/TUT-[A-Z0-9]{6}/)[0];
    await expect(page.locator("#bookings-list")).toContainText(reference);
    await expect(page.locator("#bookings-count")).toHaveText("1");

    await page.reload();
    await expect(page.locator("#bookings-list")).toContainText(reference);
    await expect(page.locator("#bookings-list")).toContainText(
      "Ava (Statistics), Tue 4:00 PM, $18",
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
    "Ava (Statistics), Tue 4:00 PM",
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

test("Version A: a booking needs a subject, and the error says so", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("group", { name: "Open times for Ava" })
    .getByLabel("Tue 4:00 PM")
    .check();
  await expect(page.locator("#choice-summary")).toContainText(
    "Choose a subject above to finish.",
  );
  await confirmButton(page).click();
  await expect(page.locator("#choice-error")).toHaveText(
    "Choose a subject for Ava before confirming.",
  );
  await expect(page.getByLabel("Subject for your session")).toBeFocused();
  await expect(page.locator("#bookings-count")).toHaveText("0");
  await page.getByLabel("Subject for your session").selectOption("Calculus I");
  await expect(page.locator("#choice-summary")).toHaveText(
    "Your choice: Ava (Calculus I), Tue 4:00 PM, $18 per session.",
  );
  await confirmButton(page).click();
  await expect(page.locator("#bookings-list")).toContainText(
    "Ava (Calculus I), Tue 4:00 PM, $18",
  );
});

test("Version A: choosing a subject shows only tutors who teach it and keeps the chosen time", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("group", { name: "Open times for Ava" })
    .getByLabel("Tue 4:00 PM")
    .check();
  await page.getByLabel("Subject for your session").selectOption("Calculus I");
  await expect(page.locator(".tutor-card")).toHaveCount(2);
  await expect(page.locator(".tutor-card h3")).toHaveText(["Ava", "Dev"]);
  await expect(
    page
      .getByRole("group", { name: "Open times for Ava" })
      .getByLabel("Tue 4:00 PM"),
  ).toBeChecked();
  await page.getByLabel("Subject for your session").selectOption("Chemistry");
  await expect(page.locator(".tutor-card h3")).toHaveText(["Chloe"]);
  await expect(page.locator("#choice-summary")).toHaveText(
    "You have not chosen a time yet.",
  );
});

test("both versions say how long a session is and where it happens", async ({
  page,
}) => {
  await page.goto("/");
  await expect(page.locator(".tutor-card").first()).toContainText(
    "50-minute session, online or on campus.",
  );
  await page.goto("/version-b.html");
  await page.getByLabel("Subject").selectOption("Calculus I");
  await page.getByRole("button", { name: "Find my tutor" }).click();
  await expect(page.locator("#match-text")).toContainText(
    "50-minute session, online or on campus.",
  );
});

test("Version B: the choice is summarized, the booking shows its subject and an old cancel message goes away", async ({
  page,
}) => {
  await page.goto("/version-b.html");
  await page.getByLabel("Subject").selectOption("Calculus I");
  await page.getByRole("button", { name: "Find my tutor" }).click();
  await expect(page.locator("#choice-summary")).toHaveText(
    "You have not chosen a time yet.",
  );
  await page.getByLabel("Tue 4:00 PM").check();
  await expect(page.locator("#choice-summary")).toHaveText(
    "Your choice: Ava (Calculus I), Tue 4:00 PM, $18 per session.",
  );
  await confirmButton(page).click();
  await page.getByRole("button", { name: /Cancel booking TUT-/ }).click();
  await expect(page.locator("#bookings-status")).toContainText("Cancelled");
  await page.getByRole("button", { name: "Find my tutor" }).click();
  await expect(page.locator("#bookings-status")).toHaveText("");
  await page.getByLabel("Thu 6:00 PM").check();
  await confirmButton(page).click();
  await expect(page.locator("#bookings-status")).toHaveText("");
  await expect(page.locator("#bookings-list")).toContainText(
    "Ava (Calculus I), Thu 6:00 PM, $18",
  );
});

test("a booking saved before subjects were stored still shows up", async ({
  page,
}) => {
  await page.goto("/");
  await page.evaluate(() =>
    localStorage.setItem(
      "peerTutoringDemoBookings",
      JSON.stringify([
        { reference: "TUT-ABC234", tutorId: "ava", slotId: "ava-tue-4pm" },
      ]),
    ),
  );
  await page.reload();
  await expect(page.locator("#bookings-list")).toContainText(
    "TUT-ABC234 · Ava, Tue 4:00 PM, $18",
  );
});

test("Version A: every photo loads and Version B can still be reached", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator("#how img").scrollIntoViewIfNeeded();
  await expect(page.locator("img")).toHaveCount(7);
  await expect
    .poll(() =>
      page
        .locator("img")
        .evaluateAll((all) => all.every((img) => img.naturalWidth > 0)),
    )
    .toBe(true);
  await page.getByRole("link", { name: "Compare Version B" }).click();
  await expect(page).toHaveURL(/version-b\.html$/);
});
