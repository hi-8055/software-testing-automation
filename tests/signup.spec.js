import {test, expect} from '@playwright/test'

test ('signup' , async ({page}) => {
    await page.goto('https://thinking-tester-contact-list.herokuapp.com/');
    await  page.getByRole('button', {name:'Sign up'}).click();
    
});

test('sign up with new user', async ({page}) => {
    await page.goto('https://thinking-tester-contact-list.herokuapp.com/');

    await  page.getByRole('button', {name:'Sign up'}).click();
    
    await expect(page).toHaveTitle('Add User');

    // fill up the form.
    await page.locator('#firstName').fill('sadikshya');
    await page.locator('#lastName').fill('panta');
    await page.locator('#email').fill('panta@gmail.com');
    await page.locator('#password').fill('sadikshya321');

    await page.locator('#submit').click();
    

})