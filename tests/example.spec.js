import {test, except} from '@playwright/test'

test('open browser', async ({page}) =>{
        await page.goto('https://thinking-tester-contact-list.herokuapp.com/');
    }
)