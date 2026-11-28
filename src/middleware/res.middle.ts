import type { NextFunction, Request, Response } from "express"

const resForMatter=(conrollerfn:Function)=>{
    return async(req:Request,res:Response,next:NextFunction)=>{
    const{status=200,message="done",data}= await conrollerfn(req,res,next)

    if(res.headersSent){
        return
    }
    
    return res.status(status).json({message,data})
    }
}
export default resForMatter

