import * as z from "zod"
import { validFeilds } from "../../common/types/valid.common.js";
import { languagEnum } from "../../enums/system.enum.js";

export const loginSchema=(lang:languagEnum)=>{
return z.object({ 
    body:z.strictObject({
        email:validFeilds(lang).email,
        password:z.string().min(1)
    })
});
}
export const signupchema=(lang:languagEnum)=>{
    return z.object({
    body:z.object({
        userName:validFeilds(lang).userName,
        confirmPassword:z.string(),
        gender:validFeilds(lang).gender,
        //phone:validFeilds(lang).phone,
        password:validFeilds(lang).password,
        
    })
.refine((value)=> {
    return value.confirmPassword===value.password
    },{error:"pass Not matched"} 
)}
    )}
    
// export const updateSchema=(lang:languagEnum)=>{
// return z.object({ 
//     body:loginBody(lang).extend({
//         userName:validFeilds(lang).userName,
//         // phone:validFeilds(lang).phone,
//         gender:validFeilds(lang).gender.optional(),
//         DOB:z.date().optional(),
//         confirmPaaword:z.string()
//     }).refine((value)=> {
//         return value.confirmPaaword===value.password
//     },{error:"pass Not matched"})
// })
// }
export const confirmEmailSchema = (lang: languagEnum) =>
z.object({
    body: z.strictObject({
    email: validFeilds(lang).email,
    otp: z.string().regex(/^\d{6}$/),
    }),
})

export const resendOtpSchema = (lang: languagEnum) =>
z.object({
    body: z.strictObject({
    email: validFeilds(lang).email,
    }),
})