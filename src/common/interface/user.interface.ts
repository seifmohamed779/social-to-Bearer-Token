import mongoose from "mongoose"
import { AccessEnum, GenderEnum } from "../../enums/user.enum.js"

export interface IUSER{
    firstName:string,
    lastName:string,
    email:string,
    password:string,
    phone:string,
    role:AccessEnum,
    gender:GenderEnum,
    DOB:string,
    confirmEmail:boolean
    profilePic:string,
    coverPic:string,
    DeletedAt:string,
    changeTime:string,
    followers?:mongoose.Types.ObjectId,
    following?:mongoose.Types.ObjectId,
    isPrivate?: boolean;
}