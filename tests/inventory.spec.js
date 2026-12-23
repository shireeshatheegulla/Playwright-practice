import {test,expect} from '@playwright/test';
import {LoginPage} from '../Pages/Loginpage';
import {inventorypage} from '../Pages/inventorypage';
import {CartPage} from '../Pages/CartPage';

test.beforeEach(async({page})=>{
    const loginPage = new LoginPage(page);
    await page.goto("https://www.saucedemo.com/");
    await loginPage.login("standard_user","secret_sauce");
})
test('inventorypage', async({page})=>{
    const Inventorypage = new inventorypage(page);
    await Inventorypage.addBackpackToCart();
    await expect(Inventorypage.cartbadge).toHaveText("1");

})

test("cartpage",async({page})=>{
    const Inventorypage=new inventorypage(page);
    await Inventorypage.addBackpackToCart();
    await Inventorypage.goToCart();
    const cartpage=new CartPage(page);
    await expect(cartpage.cartItemName).toHaveText("Sauce Labs Backpack");
})