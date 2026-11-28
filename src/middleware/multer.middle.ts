import { Request } from "express"
import multer from "multer"
import{tmpdir}from "node:os"
import appError from "../common/types/error.types.js"
import { MulterEnum, StoreEnum } from "../enums/multer.js"

export const multerCloud=({
    customTypes=MulterEnum.image,
    storeType=StoreEnum.memory
}:{
    customTypes?:string[],
    storeType?:StoreEnum
})=>{
const storage=storeType==StoreEnum.memory?
multer.memoryStorage():
multer.diskStorage({
    destination:tmpdir(),
    filename:(req,file,cb)=>{
        cb(null,Date.now()+Math.random()+"socail"+file.originalname)
    }
})
function fileFilter(req:Request,file:Express.Multer.File,cb:multer.FileFilterCallback){
    if(customTypes?.includes(file.mimetype)){
        cb(null,true)
    }
    else{
        cb(new appError("Invalid File"))
    }
}
const upload=multer({storage,fileFilter})
    return upload
}