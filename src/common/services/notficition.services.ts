import { App, cert, initializeApp } from "firebase-admin";
import { getMessaging } from "firebase-admin/messaging";
import { readFileSync } from "node:fs";
import { join } from "node:path";
class NotficionServices{
    private client:App
    constructor(){
        this.client=initializeApp({
            credential:cert(
                JSON.parse(
                    readFileSync(join(__dirname,"../../config/social-route-68c63-firebase-adminsdk-fbsvc-70d6575508.json"))as unknown as any
                )
            )
        })
    }
    async sendNots({token,data}:{token:string,data:{title:string,body:string}}){
        return await getMessaging(this.client).send({
            token,
            data,
        })
    }
}
export default new NotficionServices()