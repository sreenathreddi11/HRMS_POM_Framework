// To provide Objects / elements & methods/ functions related to the Login Page
import { BaseClass } from "../Utils/BaseClass";

export class LoginPage extends BaseClass {
    //**********objects / elements ******* */
static textbox_loginname = "//input[@name='txtUserName']";
static textbox_password = "//input[@name='txtPassword']";
static button_login = "//input[@name='Submit']";
    //**********methods / functions ******* */
static async login(username: string, password: string) {
    await this.page.locator(this.textbox_loginname).fill(username);
    await this.page.locator(this.textbox_password).fill(password);
    await this.page.locator(this.button_login).click();
    console.log("Login Completed");
}
}