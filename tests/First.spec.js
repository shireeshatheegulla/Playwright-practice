import {test,expect} from '@playwright/test'

test('has title', async ({page}) => {
       await page.goto("http://www.google.com/")
       await expect(page).toHaveTitle(/Google/)
       await page.waitForTimeout(3000)
    })
    