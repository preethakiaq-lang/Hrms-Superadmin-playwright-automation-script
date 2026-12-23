import { createBdd } from "playwright-bdd";
import { expect } from "allure-playwright";
import { userrolepage } from "../pages/userrolepage.js";
const { Given, When, Then, Before } = createBdd();

/** @type {userrolepage} */
let Userrolepage;

Before(async ({ page }) => {
 Userrolepage = new userrolepage(page);
});