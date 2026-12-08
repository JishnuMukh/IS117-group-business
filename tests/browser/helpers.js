export const versions = [
  ["Version A", "/"],
  ["Version B", "/version-b.html"],
];

export const confirmButton = (page) =>
  page.getByRole("button", { name: "Confirm demo booking", exact: true });

// Version A lists every tutor; Version B asks two questions first.
export const chooseAvaTuesday = async (page, route) => {
  await page.goto(route);
  if (route === "/") {
    await page
      .getByLabel("Subject for your session")
      .selectOption("Statistics");
    await page
      .getByRole("group", { name: "Open times for Ava" })
      .getByLabel("Tue 4:00 PM")
      .check();
  } else {
    await page.getByLabel("Subject").selectOption("Statistics");
    await page.getByRole("button", { name: "Find my tutor" }).click();
    await page.getByLabel("Tue 4:00 PM").check();
  }
};
