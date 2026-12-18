//to provide common utility functions
import { BaseClass } from "./BaseClass";

export class CommonFun extends BaseClass {
static async openApplication(url : string){
    await this.page.goto(url);
    console.log(`Application opened`);
    }
static async waitstmt(){
    await this.page.waitForTimeout(3000);
    console.log(`Waited for 3 seconds`);
}

}