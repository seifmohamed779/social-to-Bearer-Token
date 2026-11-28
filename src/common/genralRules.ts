import z from"zod"
import {Types} from"mongoose"
export const generalRules={
    id:z.string().refine((value)=>{
        return Types.ObjectId.isValid(value)?true:false
    }),
    file:z.object({
        filedName:z.string(),
        originalName:z.string(),
        encoding:z.string(),
        mimeType:z.string(),
        fileName:z.string().optional(),
        size:z.number().optional(),
        dest:z.string().optional(),
        path:z.string().optional(),
    }),
    email:z.string(),
    password:z.string()
}