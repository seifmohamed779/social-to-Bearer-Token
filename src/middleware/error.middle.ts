import type { NextFunction, Request, Response } from "express";
import type appError from "../common/types/error.types.js";
// import type express  from "express";

export function globalerrMiddel(err:appError,req:Request,res:Response,next:NextFunction){
    console.log({err});
    
    
    res.status(err.status||600).json({status:err.status, err:err.message,cause:err.cause});
    
}