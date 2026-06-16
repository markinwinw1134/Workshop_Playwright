import { test, expect } from "@playwright/test";

const url: string = "https://automate-test.stpb-digital.com/login/";
let locator_email: string = "#email";
let locator_pass: string =
  '//*[@id="__next"]/div[1]/div/div/div[2]/div/div/form/div[2]/div/input';
let locator_btnLogin: string = "#btn-login";
let locator_msgEmail: string = "email must be a valid email";
let locator_msgPass: string = "password must be at least 5 characters";
let locator_btnHidepass: string =
  '//*[@id="__next"]/div[1]/div/div/div[2]/div/div/form/div[2]/div/div/button';

test.beforeEach("Open Url", async ({ page }) => {
  await page.goto(url);
});

test("Validate to default page", async ({ page }) => {
  // await page.goto(url);
  await expect(page).toHaveTitle("Kru P' Beam - STPB");
  await expect(page.getByText("Welcome to Kru P' Beam! 👋🏻")).toBeVisible();
  await expect(page.locator(locator_email)).toBeVisible();
  await expect(page.locator(locator_pass)).toBeVisible();
  await expect(page.locator(locator_btnLogin)).toBeVisible();
  await expect(
    page.getByRole("link", { name: "Create an account" }),
  ).toBeVisible();
});

test("Validate show name page", async ({ page }) => {
  //await page.goto(url);
  await expect(page).toHaveTitle("Kru P' Beam - STPB");
});

test("Validate the email format is valid", async ({ page }) => {
  //await page.goto(url);
  await page.locator(locator_email).fill("user.test@krupbeam.com");
  await expect(page.locator(locator_email)).toHaveValue(
    "user.test@krupbeam.com",
  );
  await expect(page.getByText(locator_msgEmail)).not.toBeVisible();
});

test("Validate the email format is invalid ", async ({ page }) => {
  //await page.goto(url);

  let data: string[] = ["user.testkrupbeam.com", "ไทย", "09912345678"];

  for (let x of data) {
    await page.locator(locator_email).fill(x);
    await expect(page.locator(locator_email)).toHaveValue(x);
    await page.locator(locator_btnLogin).click();
    await expect(page.getByText(locator_msgEmail)).toBeVisible();
  }
});

test("Validate the password format is valid", async ({ page }) => {
  //await page.goto(url);
  await page.locator(locator_pass).fill("1234567890");
  await expect(page.locator(locator_pass)).toHaveValue("1234567890");
  await expect(page.getByText(locator_msgPass)).not.toBeVisible();
});

test("Validate the password format is invalid ", async ({ page }) => {
  //await page.goto(url);

  let data: string[] = ["123", "ไทย", "test"];

  for (let x of data) {
    await page.locator(locator_pass).fill(x);
    await expect(page.locator(locator_pass)).toHaveValue(x);
    await page.locator(locator_btnLogin).click();
    await expect(page.getByText(locator_msgPass)).toBeVisible();
  }
});

test("Validate the  button hide password is click", async ({ page }) => {
  //await page.goto(url);
  await page.locator(locator_pass).fill("1234567890");
  await expect(page.locator(locator_pass)).toHaveValue("1234567890");
  await page.locator(locator_btnHidepass).click();
  await expect(page.locator(locator_btnHidepass)).toBeEnabled();
});

test("Validate the email and password are valid", async ({ page }) => {
  // await page.goto(url);
  await page.locator(locator_email).fill("user.test@krupbeam.com");
  await page.locator(locator_pass).fill("jKNsrapwLNV7eBN");
  await expect(page.locator(locator_email)).toHaveValue(
    "user.test@krupbeam.com",
  );
  await expect(page.locator(locator_pass)).toHaveValue("jKNsrapwLNV7eBN");
  await page.locator(locator_btnLogin).click();
  await expect(page.getByText("Search Filters")).toBeVisible();
  await expect(page).toHaveURL(
    "https://automate-test.stpb-digital.com/user/list/",
  );
});

test("Validate the email and password are invalid", async ({ page }) => {
  //await page.goto(url);
  await page.locator(locator_email).fill("test12345678@gmail.com");
  await page.locator(locator_pass).fill("12345678900");
  await expect(page.locator(locator_email)).toHaveValue(
    "test12345678@gmail.com",
  );
  await expect(page.locator(locator_pass)).toHaveValue("12345678900");
  await page.locator(locator_btnLogin).click();
  await expect(page.getByText("Email or Password is invalid")).toBeVisible();
});

test("Validate required fields for input text", async ({ page }) => {
  // await page.goto(url);
  await page.locator(locator_btnLogin).click();
  await expect(page.getByText("email is a required field")).toBeVisible();
  await expect(page.getByText(locator_msgPass)).toBeVisible();
});

test("Validate Hyperlink Create an account", async ({ page }) => {
  //await page.goto(url);
  await page.getByRole("link", { name: "Create an account" }).click();
  await expect(page).toHaveURL(
    "https://automate-test.stpb-digital.com/register",
  );
});

test.afterEach("capture", async ({ page }, testinfo) => {
  if (testinfo.status !== testinfo.expectedStatus) {
    await page.screenshot({
      // เปลี่ยนจาก ' เป็น `
      path: `screeshorts/${testinfo.title}.png`,
      fullPage: true,
    });
  }
});
