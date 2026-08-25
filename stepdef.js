
//execute using npx cucumber-js
 import { Given, When, Then} from "@cucumber/cucumber";
import {chromium} from "playwright";
import { expect } from "playwright/test";

let browser;
let page;

Given("user navigate to {string}", async function(url){
    
    await this.page.goto("https://www.amazon.com/");
});


When("user enter {string} in {string} textbox", async function(data, dataBox){
    //page.locator("").fill("")
    await page.getByRole('searchbox',{name:'Search Amazon'}).fill(item);
})

When("user click on login button", async function(){
    await page.getByRole('button', {name: 'login'}).click();
})

When("user validate dashboard", async function(){
    await expect(page).toHaveURL('https://www.amazon.com/')
})

When("user validate error msg {string}", async function(errorMsg){
    await expect (page.locator(".error-message")).toHaveText(errorMsg);
})
