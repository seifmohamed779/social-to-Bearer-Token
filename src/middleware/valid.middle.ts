import type{ NextFunction, Request, Response } from "express";
import { BadReq } from "../common/types/exceptions.js";
export function validi(schema:any) {
    return(req:Request,res:Response,next:NextFunction)=>{
        const language=req.headers["accept-language"]||"en"
        const validDate=schema(language).safeParse({body:req.body,params:req.params,query:req.query
        })

    if(!validDate.success){
throw new BadReq("valid failed",validDate.error.issues)
    }   
    console.log({validDate:validDate.data});
    
    //req.validDate=validDate.data
    next()
}
}