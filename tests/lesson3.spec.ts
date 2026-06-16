import { test, expect } from "@playwright/test";

test("test table", async ({ page }) => {
  await page.goto("https://testautomationpractice.blogspot.com/");
  // const rowLocator = page.locator('tr',{hasText:'Learn Selenium'});
  // const cell = rowLocator.locator('td').nth(0);
  // let data = await cell.innerText();
  // console.log(data);

  // const body = page.locator('tbody tr');
  // const rowcount = await body.count();
  // let names:string[] = [];
  // console.log(rowcount)

  // for(let i = 0 ; i < rowcount ; i++){
  //     const dataCell = body.locator('td').nth(i).first();
  //     const data = await dataCell.innerText();
  //     names.push(data);
  // }

  // console.log(names)

  //screenshot เต็มหน้า
  await page.screenshot({
    path: "D:/Playwright/screeshorts/full.png",
    fullPage: true,
  });

  //screenshot แต่ละ Element ที่เฉพาะเจาะจง
  const name = page.locator("#name");
  await name.screenshot({
    path: "D:/Playwright/screeshorts/name.png",
  });
});
