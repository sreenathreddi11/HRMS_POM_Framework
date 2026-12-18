//to provide common functionalities

import {BaseClass} from "./BaseClass"

export class CommonFun extends BaseClass{
    static async openApplication(url: string){
        await this.page.goto(url, { waitUntil: "domcontentloaded" });
    }
}
