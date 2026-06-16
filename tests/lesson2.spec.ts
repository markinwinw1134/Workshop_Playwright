import { test, expect } from "@playwright/test";

test.beforeEach(async ({ page }) => {
  await page.goto("https://automate-test.stpb-digital.com/register/");
});

test("test chcekbox", async ({ page }) => {
  await page.getByLabel("SQL").check();
  await page
    .locator(
      '//*[@id="__next"]/div[1]/div/div/div/div/div/div/form/div[7]/div/label[1]/span[1]/input',
    )
    .uncheck();
  await expect(page.getByLabel("SQL")).not.toBeChecked();

  let resulf = await page
    .locator(
      '//*[@id="__next"]/div[1]/div/div/div/div/div/div/form/div[7]/div/label[1]/span[1]/input',
    )
    .isChecked();
  console.log(resulf);
  await page.getByLabel("SQL").check();
  resulf = await page
    .locator(
      '//*[@id="__next"]/div[1]/div/div/div/div/div/div/form/div[7]/div/label[1]/span[1]/input',
    )
    .isChecked();
  console.log(resulf);

  await expect(page.getByLabel("SQL")).toBeChecked();
});

test("test radiobutton", async ({ page }) => {
  await page.getByRole("radio", { name: "Female" }).check();
  await expect(page.getByRole("radio", { name: "Female" })).toBeChecked();

  await page.locator("[value = 'male']").check();
  await expect(page.locator("[value = 'male']")).toBeChecked();

  let resulf = await page.getByRole("radio", { name: "Female" }).isChecked();
  console.log(resulf);
  resulf = await page.getByRole("radio", { name: "Male" }).isChecked();
  console.log(resulf);
});

test("test dropdown", async ({ page }) => {
  await page.goto("https://web-demo.qahive.com/form-demo");
  await page
    .locator('//*[@id="root"]/main/div/div/form[1]/div[5]/select')
    .selectOption("TH");
  await expect(
    page.locator('//*[@id="root"]/main/div/div/form[1]/div[5]/select'),
  ).toHaveValue("TH");

  await page
    .locator('//*[@id="root"]/main/div/div/form[1]/div[5]/select')
    .selectOption({ label: "Philippines" });
  await expect(
    page.locator('//*[@id="root"]/main/div/div/form[1]/div[5]/select'),
  ).toHaveValue("PH");

  await page
    .locator('//*[@id="root"]/main/div/div/form[1]/div[5]/select')
    .selectOption({ index: 3 });
  await expect(
    page.locator('//*[@id="root"]/main/div/div/form[1]/div[5]/select'),
  ).toHaveValue("HK");
});

test.only("popup", async ({ page }) => {
  await page.goto("https://web-demo.qahive.com/form-demo");
  await page.getByTestId("alert-1").click();
  await page.on("dialog", (dialog) => dialog.accept());

  await page.getByTestId("alert-2").click();
  await page.on("dialog", (dialog) => dialog.dismiss());
});
