import { IUSER } from "../../common/interface/user.interface.js";
import type { Request, NextFunction, Response } from "express";
import appError from "../../common/types/error.types.js";
import  UserRepo  from "../../DB/repo/user.repo.js";
import { S3Services } from "../../common/services/s3.services.js";
import jwt from "jsonwebtoken";
import { IRequest } from "../../middleware/authen.js";

class authService {
private readonly useeerModel = UserRepo;
private readonly s3services = new S3Services();
constructor() {}

signup = async (req: Request, res: Response, next: NextFunction) => {
    const { email, firstName, lastName, password, gender, phone }: IUSER =req.body;
    const emailExist = await this.useeerModel.findone({ filter: { email } });
    if (emailExist) {
    throw new appError("email Exist", 409);
    }
    const user = await this.useeerModel.create({
    email,
    firstName,
    lastName,
    password,
    gender,
    phone
    } as Partial<IUSER>)
    return user ;
};
signin = async (req: Request, res: Response, next: NextFunction) => {
    const { email,password}=req.body;
    const emailExist = await this.useeerModel.model.findOne({ email }).setOptions({ strictQuery: false });
    console.log("Repo query:", emailExist);
    if (!emailExist) {
    throw new appError("email not Exist", 409);
    }
    const token=jwt.sign({id:emailExist._id}, "ahmed123")
    res.json({message:"done",token})
};
profile = async (req: IRequest, res: Response, next: NextFunction) => {

    res.json({message:"done",user:req.user})
};



// Test = async (req: Request, res: Response, next: NextFunction) => {
//     let user = new userModel({
//     email:`seif-${Date.now()}@gmail.com`,
//     firstName:"Seif",
//     lastName :"Mohamed",
//     password :"Seidfff925@",
//     confirmPassword :"Seidfff925@",
//     gender:GenderEnum.MALE,
//     phone:"+201274033052"
//     })
//     await user.save({})
//     user.lastName="Ahmed",
//     await user.save()

//     res.json({ message: "Sign up donee", user });
// }
// Test = async (req: Request, res: Response, next: NextFunction) => {
//     let user = await userModel.({firstName:"Sfnlsv"} as any)
//         res.json({ message: "findOne donee", user });
//     }
// }
Test = async (req: Request, res: Response, next: NextFunction) => {
    // let user = await userModel.find({firstName:"Seif",paranoid:false} as any)
    //     res.json({ message: "findOne donee", user });
    const key=await this.s3services.uploadFile({
        file:req.file!,
        path:"users"
    })
    res.json({ message: "upload `donee", key });
    }

Tests = async (req: Request, res: Response, next: NextFunction) => {
    const key=await this.s3services.uploadFiles({
        files:req.files as Express.Multer.File[],
        path:"attachments",
        isLarge:false
    })
    res.json({ message: "upload `donee", key });
    }

getTest = async (req: Request, res: Response, next: NextFunction) => {
    const{filename,ContentType}=req.body
    const {Key,Url}=await this.s3services.getUrl({
    path:"attachmnts",
    filename,
    ContentType
    })
    res.json({ message: "gerUrl `donee",Key, Url });
    }
}

export default new authService()
