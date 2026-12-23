import {test,expect} from '@playwright/test';
import {LoginPage} from '../Pages/Loginpage';
import {inventorypage} from '../Pages/inventorypage';

test('inventorypage', async({page})=>{
    const loginPage = new LoginPage(page);
    await loginPage.login("standard_user","secret_sauce");
    const Inventorypage = new inventorypage(page);
    await Inventorypage.addBackpackToCart();
    await expect(Inventorypage.cartbadge).toHaveText("1");
})