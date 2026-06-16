import { expect, Page } from "@playwright/test";
import { locatorregister } from "../model/register.model";

export class RegisterPage {
  private readonly page: Page;
  constructor(page: Page) {
    this.page = page;
  }

  async goto(url: string) {
    await this.page.goto(url);
  }

  async defaultPage() {
    await expect(this.page.getByText("Kru P' Beam")).toBeVisible();
    await expect(this.page.locator(locatorregister.reset)).toBeVisible();
    await expect(this.page.locator(locatorregister.firstname)).toBeVisible();
    await expect(this.page.locator(locatorregister.lastname)).toBeVisible();
    await expect(this.page.locator(locatorregister.email)).toBeVisible();
    await expect(this.page.locator(locatorregister.password)).toBeVisible();
    await expect(this.page.locator(locatorregister.hidepass)).toBeEnabled();
    await expect(this.page.locator(locatorregister.mobile)).toBeVisible();
    await expect(this.page.locator(locatorregister.gender)).toBeVisible();
    await expect(this.page.locator(locatorregister.courseSQL)).toBeVisible();
    await expect(this.page.locator(locatorregister.courseManual)).toBeVisible();
    await expect(this.page.locator(locatorregister.courseAuto1)).toBeVisible();
    await expect(this.page.locator(locatorregister.courseAuto2)).toBeVisible();
    await expect(this.page.locator(locatorregister.nationality)).toBeVisible();
    await expect(this.page.locator(locatorregister.role)).toBeVisible();
    await expect(this.page.locator(locatorregister.plan)).toBeVisible();
    await expect(this.page.locator(locatorregister.btnSing)).toBeVisible();
  }

  async inputData(firstname: string, lastname: string, email: string, password: string, mobile: string, gender: string, isSQL: boolean, isManual: boolean, isAuto1: boolean, isAuto2: boolean, nationality: string, role: string, plan: string) {
    await this.page.locator(locatorregister.firstname).fill(firstname);
    await this.page.locator(locatorregister.lastname).fill(lastname);
    await this.page.locator(locatorregister.email).fill(email);
    await this.page.locator(locatorregister.password).fill(password);
    await this.page.locator(locatorregister.mobile).fill(mobile);

    if (gender == "Female") {
      await this.page.locator('//*[@id="__next"]/div[1]/div/div/div/div/div/div/form/div[6]/div/label[1]/span[1]/input').check();
    } else {
      await this.page.locator('//*[@id="__next"]/div[1]/div/div/div/div/div/div/form/div[6]/div/label[2]/span[1]/input').check();
    }

    if (isSQL) {
      await this.page.locator(locatorregister.courseSQL).check();
    }
    if (isManual) {
      await this.page.locator(locatorregister.courseManual).check();
    }
    if (isAuto1) {
      await this.page.locator(locatorregister.courseAuto1).check();
    }
    if (isAuto2) {
      await this.page.locator(locatorregister.courseAuto2).check();
    }

    await this.page.locator(locatorregister.nationality).click();
    await this.page.getByText(nationality).click();

    await this.page.locator(locatorregister.role).click();
    await this.page.getByText(role).click();

    await this.page.locator(locatorregister.plan).click();
    await this.page.getByText(plan).click();
  }

  async reset() {
    await this.page.locator(locatorregister.reset).click();
    await expect(this.page.locator(locatorregister.firstname)).toHaveValue("");
    await expect(this.page.locator(locatorregister.lastname)).toHaveValue("");
    await expect(this.page.locator(locatorregister.email)).toHaveValue("");
    await expect(this.page.locator(locatorregister.password)).toHaveValue("");
    // await expect(this.page.locator(locatorregister.hidepass)).toHaveValue("");
    await expect(this.page.locator(locatorregister.mobile)).toHaveValue("");
    await expect(this.page.locator(locatorregister.gender)).not.toBeChecked();
    await expect(this.page.locator(locatorregister.courseSQL)).not.toBeChecked();
    await expect(this.page.locator(locatorregister.courseManual)).not.toBeChecked();
    await expect(this.page.locator(locatorregister.courseAuto1)).not.toBeChecked();
    await expect(this.page.locator(locatorregister.courseAuto2)).not.toBeChecked();
    await expect(this.page.locator('//*[@id="__next"]/div[1]/div/div/div/div/div/div/form/div[8]/div/input')).toHaveValue("");
    await expect(this.page.locator('//*[@id="__next"]/div[1]/div/div/div/div/div/div/form/div[9]/div/input')).toHaveValue("");
    await expect(this.page.locator('//*[@id="__next"]/div[1]/div/div/div/div/div/div/form/div[10]/div/input')).toHaveValue("");
  }

  async inputFirstname(data: string, isFail: boolean) {
    await this.page.locator(locatorregister.firstname).fill(data);
    await this.page.locator(locatorregister.btnSing).click();

    if (isFail) {
      // เคส fail
      await expect(this.page.locator("#error-firstname")).toBeVisible();
      await expect(this.page.locator("#error-firstname")).toHaveText("This field is required");
    } else {
      // Case Pass
      await expect(this.page.locator(locatorregister.firstname)).toHaveValue(data);
      await expect(this.page.locator("#error-firstname")).not.toBeVisible();
    }
  }

  async inputlastname(data: string, isFail: boolean) {
    await this.page.locator(locatorregister.lastname).fill(data);
    await this.page.locator(locatorregister.btnSing).click();

    if (isFail) {
      // เคส fail
      await expect(this.page.locator("#error-lastname")).toBeVisible();
      await expect(this.page.locator("#error-lastname")).toHaveText("This field is required");
    } else {
      // Case Pass
      await expect(this.page.locator(locatorregister.lastname)).toHaveValue(data);
      await expect(this.page.locator("#error-lastname")).not.toBeVisible();
    }
  }

  async inputEmail(data: string, isFail: boolean, checkFormate: boolean) {
    await this.page.locator(locatorregister.email).fill(data);
    await this.page.locator(locatorregister.btnSing).click();

    if (isFail) {
      // เคส fail
      await expect(this.page.locator("#error-email")).toBeVisible();

      if (checkFormate) {
        await expect(this.page.locator("#error-email")).toHaveText("Invalid email address");
      } else {
        await expect(this.page.locator("#error-email")).toHaveText("This field is required");
      }
    } else {
      // Case Pass
      await expect(this.page.locator(locatorregister.email)).toHaveValue(data);
      await expect(this.page.locator("#error-email")).not.toBeVisible();
    }
  }

  async inputPassword(data: string, isFail: boolean) {
    await this.page.locator(locatorregister.password).fill(data);
    await this.page.locator(locatorregister.btnSing).click();

    if (isFail) {
      // เคส fail
      await expect(this.page.locator("#error-password")).toBeVisible();
      await expect(this.page.locator("#error-password")).toHaveText("This field is required");
    } else {
      // Case Pass
      await expect(this.page.locator(locatorregister.password)).toHaveValue(data);
      await expect(this.page.locator("#error-password")).not.toBeVisible();
    }
  }

  async inputMobile(data: string, isFail: boolean) {
    await this.page.locator(locatorregister.mobile).fill(data);
    await this.page.locator(locatorregister.btnSing).click();

    if (isFail) {
      // เคส fail
      await expect(this.page.locator("#error-mobile-phone")).toBeVisible();
      await expect(this.page.locator("#error-mobile-phone")).toHaveText("This field is required");
    } else {
      // Case Pass
      await expect(this.page.locator(locatorregister.mobile)).toHaveValue(data);
      await expect(this.page.locator("#error-mobile-phone")).not.toBeVisible();
    }
  }

  async selectGender(data: string, isFail: boolean) {
    if (isFail) {
      // เคส fail
      await this.page.locator(locatorregister.btnSing).click();
      await expect(this.page.locator("#validation-basic-gender")).toBeVisible();
      await expect(this.page.locator("#validation-basic-gender")).toHaveText("This field is required");
    } else {
      // Case Pass
      await this.page.getByRole("radio", { name: data }).check();
      await this.page.locator(locatorregister.btnSing).click();
      await expect(this.page.getByRole("radio", { name: data })).toBeChecked();
      await expect(this.page.locator("#validation-basic-gender")).not.toBeVisible();
    }
  }

  async selectCouse(data: string, isFail: boolean) {
    if (isFail) {
      // เคส fail
      await this.page.locator(locatorregister.btnSing).click();
      await expect(this.page.locator("#validation-basic-courses")).toBeVisible();
      await expect(this.page.locator("#validation-basic-courses")).toHaveText("This field is required");
    } else {
      // Case Pass
      if (data == "Automate Test") {
        await this.page.locator(locatorregister.courseAuto1).check();
        await expect(this.page.locator(locatorregister.courseAuto1)).toBeChecked();
      } else if (data == "Automate Test2") {
        await this.page.locator(locatorregister.courseAuto2).check();
        await expect(this.page.locator(locatorregister.courseAuto2)).toBeChecked();
      } else {
        await this.page.getByText(data).check();
        await expect(this.page.getByText(data)).toBeChecked();
      }
      await expect(this.page.locator("#validation-basic-courses")).not.toBeVisible();
    }
  }

  async selectNationality(data: string, isFail: boolean) {
    await this.page.locator(locatorregister.btnSing).click();

    if (isFail) {
      // เคส fail
      await expect(this.page.locator("#validation-basic-nationality")).toBeVisible();
      await expect(this.page.locator("#validation-basic-nationality")).toHaveText("This field is required");
    } else {
      // Case Pass
      await this.page.locator(locatorregister.nationality).click();
      await this.page.getByText(data).click();
      await expect(this.page.locator('//*[@id="__next"]/div[1]/div/div/div/div/div/div/form/div[8]/div/input')).toHaveValue(data);
      await expect(this.page.locator("#validation-basic-nationality")).not.toBeVisible();
    }
  }

  async selectRole(data: string, isFail: boolean) {
    await this.page.locator(locatorregister.btnSing).click();

    if (isFail) {
      // เคส fail
      await expect(this.page.locator("#validation-role")).toBeVisible();
      await expect(this.page.locator("#validation-role")).toHaveText("This field is required");
    } else {
      // Case Pass
      await this.page.locator(locatorregister.role).click();
      await this.page.getByText(data).click();
      await expect(this.page.locator('//*[@id="__next"]/div[1]/div/div/div/div/div/div/form/div[9]/div/input')).toHaveValue(data);
      await expect(this.page.locator("#validation-role")).not.toBeVisible();
    }
  }

  async selectplan(data: string, isFail: boolean) {
    await this.page.locator(locatorregister.btnSing).click();

    if (isFail) {
      // เคส fail
      await expect(this.page.locator("#validation-plan")).toBeVisible();
      await expect(this.page.locator("#validation-plan")).toHaveText("This field is required");
    } else {
      // Case Pass
      await this.page.locator(locatorregister.plan).click();
      await this.page.getByText(data).click();
      await expect(this.page.locator('//*[@id="__next"]/div[1]/div/div/div/div/div/div/form/div[10]/div/input')).toHaveValue(data);
      await expect(this.page.locator("#validation-plan")).not.toBeVisible();
    }
  }
}
