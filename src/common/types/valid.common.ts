import * as z from "zod"
import { GenderEnum } from "../../enums/user.enum.js"
import { languagEnum } from "../../enums/system.enum.js"
export const validFeilds=(lang:languagEnum)=>{
    return{
        userName:z.string().regex(/^[A-Z]{1}[a-z]{1,15}\s[A-Z]{1}[a-z]{1,20}$/gm),
        email:z.email({
            error:
            lang==languagEnum.EN
            ?"email must follow example@domain.com"
            :"يجب ان يتبع النمط الاسياسي للبريد الالكتروني"
            
        }),
    password:z.string().regex(/(?=.*[a-z])(?=.*[A-Z])(?=.*[\d])(?=.*[@$#&* ]).{8,16}/gm),
    phone:z.string().regex(/^(01|00201|\+201)(0|1|2|5){1}\d{8}$/gm),
    gender:z.literal(Object.values(GenderEnum)),
    
}
}
