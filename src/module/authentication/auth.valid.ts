import * as z from "zod"
import { validFeilds } from "../../common/types/valid.common.js";
import { languagEnum } from "../../enums/system.enum.js";
// const loginBody=(lang:languagEnum)=>{
//     return z.object({
//     email:validFeilds(lang).email,
//     password:validFeilds(lang).password
// })
// }
// export const loginSchema=(lang:languagEnum)=>{
// return z.object({ 
//     body:loginBody(lang)
// });
// }
export const signupchema=(lang:languagEnum)=>{
    return z.strictObject({
    body:z.strictObject({
        userName:validFeilds(lang).userName,
        confirmPassword:z.string(),
        gender:validFeilds(lang).gender,
        //phone:validFeilds(lang).phone,
        cofirmPassword:z.string(),
        password:validFeilds(lang).password,
        
    })
.refine((value)=> {
    return value.cofirmPassword===value.password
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