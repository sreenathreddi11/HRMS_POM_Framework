//To provide actual automation test scripts
import { test } from "@playwright/test";
import { BaseClass } from "../Utils/BaseClass";
import { CommonFun } from "../Utils/CommonFun";
import { LoginPage } from "../pages/LoginPage";
//import { VerifyPage } from "../pages/VerifyPage";
import { LogoutPage } from "../pages/LogoutPages";

test('TC_POM-Login', async ({ page }) => {
    BaseClass.page = page;
 await CommonFun.openApplication("https://sureshitacademy.in/hrms/login.php");
 //await CommonFun.waitstmt();
 await LoginPage.login("sureshit", "sureshit");
 //await CommonFun.waitstmt();
// await VerifyPage.verifyTitle("SureshIT");
 await LogoutPage.logout();
 //await CommonFun.waitstmt();
console.log("Login flow completed")
});
