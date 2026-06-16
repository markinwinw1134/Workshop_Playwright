import test, { expect, Page } from "@playwright/test";
import { RegisterPage } from "../page/register.spec";
import { locatorregister } from "../model/register.model";

const url: string = "https://automate-test.stpb-digital.com/register/";

test.beforeEach("Open Web", async ({ page }) => {
  const re = new RegisterPage(page);
  await re.goto(url);
  await expect(page).toHaveURL(url);
  await expect(page).toHaveTitle("Kru P' Beam - STPB");
});

test("Validate to default page", async ({ page }) => {
  const re = new RegisterPage(page);
  await re.defaultPage();
});

test("Validate title for Website", async ({ page }) => {
  await expect(page).toHaveTitle("Kru P' Beam - STPB");
});

test("Validate link reset for is valid", async ({ page }) => {
  const re = new RegisterPage(page);
  await re.inputData("สมชาย", "นามสมมุติ", "test@gg.com", "test123456", "0987654565", "Male", true, true, true, true, "Thai", "Admin", "Basic");
  await re.reset();
});

test("Validate the firstname is valid", async ({ page }) => {
  const re = new RegisterPage(page);
  await re.inputFirstname("ทดสอบ", false);
});

test("Validate the firstname is required", async ({ page }) => {
  const re = new RegisterPage(page);
  await re.inputFirstname("", true);
});

test("Validate the lastname is valid", async ({ page }) => {
  const re = new RegisterPage(page);
  await re.inputlastname("นามสมมุติ", false);
});

test("Validate the lastname is required", async ({ page }) => {
  const re = new RegisterPage(page);
  await re.inputlastname("", true);
});

test("Validate the email is valid", async ({ page }) => {
  const re = new RegisterPage(page);
  await re.inputEmail("Test1234@gmail.com", false, false);
});

test("Validate the email format is invalid", async ({ page }) => {
  const re = new RegisterPage(page);
  let data: string[] = ["Test1234gmail.com", "ไทย", "09912345678"];

  for (let d of data) {
    await re.inputEmail(d, true, true);
  }
});

test("Validate the email is required", async ({ page }) => {
  const re = new RegisterPage(page);
  await re.inputEmail("", true, false);
});
test("Validate the password is valid", async ({ page }) => {
  const re = new RegisterPage(page);
  await re.inputPassword("1234567890", false);
});

test("Validate the password is required", async ({ page }) => {
  const re = new RegisterPage(page);
  await re.inputPassword("", true);
});
test("Validate the moblie is valid", async ({ page }) => {
  const re = new RegisterPage(page);
  await re.inputMobile("08222222222", false);
});

test("Validate the moblie is required", async ({ page }) => {
  const re = new RegisterPage(page);
  await re.inputMobile("", true);
});

test("Validate the gender is valid", async ({ page }) => {
  const re = new RegisterPage(page);
  await re.selectGender("Female", false);
});

test("Validate the courseSQL is valid", async ({ page }) => {
  const re = new RegisterPage(page);
  await re.selectCouse("SQL", false);
});

test("Validate the courseManual is valid", async ({ page }) => {
  const re = new RegisterPage(page);
  await re.selectCouse("Test Manual", false);
});

test("Validate the courseAuto1 is valid", async ({ page }) => {
  const re = new RegisterPage(page);
  await re.selectCouse("Automate Test", false);
});

test("Validate the courseAuto2 is valid", async ({ page }) => {
  const re = new RegisterPage(page);
  await re.selectCouse("Automate Test2", false);
});

test("Validate the nationnality is valid", async ({ page }) => {
  const re = new RegisterPage(page);
  await re.selectNationality("Thai", false);
});

test("Validate the role is valid", async ({ page }) => {
  const re = new RegisterPage(page);
  await re.selectRole("admin", false);
});

test("Validate the plan is valid", async ({ page }) => {
  const re = new RegisterPage(page);
  await re.selectplan("basic", false);
});

test("Validate input data is valid", async ({ page }) => {
  const re = new RegisterPage(page);
  await re.inputData("สมชาย", "นามสมมุติ", "test@gg.com", "test123456", "0987654565", "Male", true, true, true, true, "Thai", "Admin", "Basic");
  await page.locator(locatorregister.btnSing).click();
  await expect(page.getByText("Register Success")).toBeVisible();
  await page.locator("#btn-ok").click();
  await expect(page).toHaveURL("https://automate-test.stpb-digital.com/login/");
});

test("Validate input data is required", async ({ page }) => {
  const re = new RegisterPage(page);
  await re.inputFirstname("",true);
  await re.inputlastname("",true);
  await re.inputEmail("",true,false);
  await re.inputPassword("",true);
  await re.inputMobile("",true);
  await re.selectGender("",true);
  await re.selectCouse("",true);
  await re.selectNationality("",true);
  await re.selectRole("",true);
  await re.selectplan("",true);
  
});
