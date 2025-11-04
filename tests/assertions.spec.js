import test, {page, expect} from '@playwright/test'

test('Assertions Demo', async({page}) => {
     
await page.goto('https://kitchen.applitools.com/')
await page.pause()

//ASSERTIONS
//check element present or not

await expect (page.locator('text=the Kitchen')).toHaveCount(1)


if(await page.$ ('text=the Kitchen')) {

    await page.locator('text=the Kitchen').click()
}


//check element hidden or visible

await expect (page.locator('text=the Kitchen')).toBeVisible()
await expect.soft (page.locator('text=the Kitchen')).toBeHidden()


//check enabled or disabled

await expect (page.locator('text=the Kitchen')).toBeEnabled()
await expect.soft (page.locator('text=the Kitchen')).toBeDisabled()

//check text

await expect (page.locator('text=the Kitchen')).toHaveText('The Kitchen')
await expect (page.locator('text=the Kitchen')).not.toHaveText('The Kitchen')

//check attribute value

await expect (page.locator('text=the Kitchen')).toHaveAttribute('class', /.*css-dpmy2a/)
await expect (page.locator('text=the Kitchen')).not.toHaveClass(/.*css-dpmy2a/)

//check page url and title

await expect (page).toHaveURL('https://kitchen.applitools.com/')
await expect (page).toHaveTitle(/.* Kitchen/)

//visual validation

await expect (page).toHaveScreenshot()



})
