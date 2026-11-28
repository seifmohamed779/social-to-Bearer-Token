import type { NextFunction, Request, Response } from "express";
import appError from "../common/types/error.types.js";
import  jwt, { JwtPayload }  from "jsonwebtoken";
import UserRepo  from "../DB/repo/user.repo.js";
export interface IRequest extends Request {
    user?:any,
    decoded?:any
}
export const authentication=async (req:IRequest,res:Response,next:NextFunction)=>{
    const {authorization}=req.headers    
    const [prefix,token]=authorization?.split(" ") as string[]
    if(!token){
        throw new appError("token not exist")
    }
    const decoded=jwt.verify(token,"ahmed123")as JwtPayload
    if(!decoded){
        throw new appError("invalid Payload",400)
    }
    const user=await UserRepo.findone({       
        filter:{
            _id:decoded.id
        }
    })
    if(!user){
        throw new appError("user not found",404)
    }
    console.log(decoded.iat);

    req.user=user
    req.decoded=decoded
    next()

}