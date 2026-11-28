import nodemailer, { SendMailOptions } from "nodemailer";
import { EMAIL_PASS, EMAIL_USER } from "../../config/config.js";
import { randomInt } from "crypto";

const sendEmail=async(options:SendMailOptions)=>{
    const TransMail=nodemailer.createTransport({
        service:"gmail",
        auth:{
            user:EMAIL_USER,
            pass:EMAIL_PASS
        }
    })
    const info=await TransMail.sendMail({
        from:EMAIL_USER,
        to:options.to,
        subject:options.subject,
        html:options.html||"",
        attachments:options.attachments||[]
    })
    console.log(info.messageId);
    
    return info.accepted.length>0?true:false
}
export const GenOTP=async()=>{
    return randomInt(1000000,9999999).toString()
}
export default sendEmail