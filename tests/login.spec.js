import { page,  expect } from "@playwright/test";

test ('TC-001 Valid username' , async({page}) => {
  await page.goto('https://thinking-tester-contact-list.herokuapp.com/')

  await page.locator('#email').fill('panta@gmail.com');
  await page.locator('#password').fill('sadikshya321');

  await page.locator('#submit').click();
})