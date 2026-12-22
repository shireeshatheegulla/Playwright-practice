import {test,expect} from '@playwright/test';
import {LoginPage} from '../Pages/Loginpage';

test('login test',async({page})=>{
    const loginPage = new LoginPage(page);
    await loginPage.login("standard_user","secret_sauce");
    await expect(page).toHaveURL(/inventory.html/);
})
test('login test with invalid credentials',async({page})=>{
    const loginPage = new LoginPage(page);
    await loginPage.login("standard_user","secret_sauce1");
    await expect(loginPage.errorMessage).toBeVisible();
})