import {test,expect} from '@playwright/test'

test.only ('Test Locator' , async ({page})=> {
    await page.goto('https://automate-test.stpb-digital.com/login/')
    await page.locator('#emai').fill('admin');//ID
    //await page.locator('email').fill('admin'); //Name
    await page.getByPlaceholder('admin@krupbeam.com').fill('admin'); //ดึงจากคำแนะนำ
    //await page.locator('class="MuiOutlinedInput-input MuiInputBase-input css-pv9vr9"').fill('admin'); // CSS
    await page.getByLabel('email is a required field');
    await page.getByRole('button',{name:'LOGIN'});
    await page.getByText('LOGIN');
    
})

test('Test Assertion' , async ({page})=>{
    // สั่งให้ระบบทำงานอะไร
    await page.goto('https://automate-test.stpb-digital.com/login/');
    await page.locator('#email').fill('admin');// กรอก email
    await page.locator('#btn-login').click(); // กดปุ่ม login

    // expect คือการตรวจสอบ
    await expect(page.locator('//*[@id="__next"]/div[1]/div/div/div[2]/div/div/form/div[1]/p')).toHaveText('email must be a valid email')
    await expect(page.locator('#btn-login')).toBeDisabled(); // เช็คการปิดปุ่ม
    await expect(page.locator('#btn-login')).toBeEnabled(); // เช็คการเปิดปุ่ม
    await expect(page).toHaveURL('https://automate-test.stpb-digital.com/login/') // เช็คการเปิด URL
}) 