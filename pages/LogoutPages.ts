// To provide Objects / elements & methods/ functions related to the Logout Page

import { BaseClass } from "../Utils/BaseClass"

export class LogoutPage extends BaseClass{
    //********objects / elements  */
    static link_logout = "//a[text()='Logout']";
    
    //********methods / functions  */
    static async logout(){
        await this.page.locator(this.link_logout).click();
        console.log("Logout completed");
    }
}