import { IUSER } from "../../common/interface/user.interface.js";
import type { Request, NextFunction, Response } from "express";
import appError from "../../common/types/error.types.js";
import  UserRepo  from "../../DB/repo/user.repo.js";
import { S3Services } from "../../common/services/s3.services.js";
import jwt from "jsonwebtoken";
import { IRequest } from "../../middleware/authen.js";
import { compare,hash } from "bcrypt";
import sendEmail, { GenOTP } from "../../common/services/email.services.js";
import { redisService } from "../../DB/redis.db.js";
import { OtpType } from "../../enums/user.enum.js";
import { JWT_ACCESS_EXPIRES_IN, JWT_REFRESH_EXPIRES_IN, JWT_USER_ACCESS_SIGNUTURE, JWT_USER_REFRESH_SIGNUTURE, OTP_BREAK, OTP_MAX_TRY, OTP_TTL } from "../../config/config.js";

class authService {
    private readonly useeerModel = UserRepo;
    private readonly s3services = new S3Services();
    constructor() {}
    private otpKeys = (type: OtpType, email: string) => ({
        otp: `otp:${type}:${email}`,
        cooldown: `otp:cooldown:${type}:${email}`,
        attempts: `otp:attempts:${type}:${email}`,
    })
    private sendOtp = async (email: string, type: OtpType, subject: string) => {
        const keys=this.otpKeys(type,email)
        if (await redisService.exists(keys.cooldown)) {
            const wait = await redisService.ttl(keys.cooldown)
            throw new appError(`wait ${wait}s before requesting a new code`, 429)
        }
        const otp = await GenOTP()
        await redisService.set({ key: keys.otp, value:otp, ttl: OTP_TTL })
        await redisService.set({ key: keys.cooldown, value: 1, ttl: OTP_BREAK })
        await redisService.del(keys.attempts)
        await sendEmail({
            to: email,
            subject,
            html: `<h2>Your code: ${otp}</h2><p>It expires in ${Math.floor(OTP_TTL/60)} minutes.</p>`,
        })
    }       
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
    password:await hash(password,12),
    gender,
    phone
    } as Partial<IUSER>)
    await this.sendOtp(email,OtpType.CONFIRM_EMAIL,"confirm your Email")
    return {user} ;
};

confirmEmail = async (req: Request, res: Response, next: NextFunction) => {
    const { email, otp } = req.body;

    const keys = this.otpKeys(OtpType.CONFIRM_EMAIL, email);

    // Find user
    const userExist = await this.useeerModel.findone({
        filter: { email }
    });

    if (!userExist) {
        throw new appError("Invalid email", 404);
    }

    if (userExist.confirmEmail) {
        throw new appError("Email already confirmed", 409);
    }

    // Get OTP
    const otpValue = await redisService.get(keys.otp);

    if (!otpValue) {
        throw new appError("Expired OTP", 400);
    }

    // Check attempts
    const attempts = Number(await redisService.get(keys.attempts)) || 0;

    if (attempts >= OTP_MAX_TRY) {
        throw new appError("Too many attempts, request a new code", 429);
    }

    // Compare OTP
    if (String(otp) !== otpValue) {
        const newAttempts = await redisService.incr(keys.attempts);

        if (newAttempts === 1) {
            await redisService.expire(keys.attempts, OTP_TTL);
        }

        if (newAttempts >= OTP_MAX_TRY) {
            await redisService.del(keys.otp);
            throw new appError("Too many attempts, request a new code", 429);
        }

        throw new appError(
            `Invalid OTP. ${OTP_MAX_TRY - newAttempts} attempts remaining`,
            403
        );
    }

    // Update user
    const user = await this.useeerModel.findandUpdate({
        filter: { email },
        update: { confirmEmail: true },
        options: {}
    });

    if (!user) {
        throw new appError("User not found", 404);
    }

    // Delete OTP keys
    await redisService.del([
        keys.otp,
        keys.attempts,
        keys.cooldown
    ]);

    return res.status(200).json({
        message: "Email confirmed successfully"
    });
};

signin = async (req: Request, res: Response, next: NextFunction) => {
    const { email,password}=req.body;
    const emailExist = await this.useeerModel.model.findOne({ email })
    if (!emailExist) {
    throw new appError("email not Exist", 409);
    }
    const isPasswordValid = await compare(password, emailExist.password);
    if (!isPasswordValid) {
        throw new appError("Invalid password", 401);
    }
    if (!emailExist.confirmEmail) {
    throw new appError("Please confirm your email first", 403);
}
    const access_token=jwt.sign({id:emailExist._id},JWT_USER_ACCESS_SIGNUTURE!,{expiresIn:JWT_ACCESS_EXPIRES_IN})
    const refresh_token=jwt.sign({id:emailExist._id},JWT_USER_REFRESH_SIGNUTURE!,{expiresIn: JWT_REFRESH_EXPIRES_IN})
    res.json({message:"done",data:{refresh_token,access_token}})
};
profile = async (req: IRequest, res: Response, next: NextFunction) => {

    res.json({message:"done",user:req.user})
    console.log("SIGN SECRET:", JWT_USER_ACCESS_SIGNUTURE);
    }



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
updateProfile=async(req:IRequest,res:Response,next:NextFunction)=>{
    const{firstName,lastName,phone,DOB,gender}=req.body
    const user=await this.useeerModel.findandUpdate({
        filter:{_id:req.user._id},
        update:{
            firstName,
            lastName,
            phone,
            DOB,
            gender
        },
        options:{
            new:true,
            runValidators:true
        }
    })
    if(!user) throw new appError("user not found",404)
    return res.json({message:"profile updated",user})    
}
follow=async(req:IRequest,res:Response)=>{
    const {userId}=req.params
    const myID=req.user._id
    if(myID.toSring()===userId){
        throw new appError("You can't follow your self😒",900)  
    }
        const user = await this.useeerModel.findone({
        filter: { _id: userId }
    });
    if(!user) throw new appError("user not found",404)
    await this.useeerModel.findandUpdate({
        filter:{_id:myID},
        update:{$addToSet:{following:userId}},
        options:{new:true}
    })
    await this.useeerModel.findandUpdate({
        filter: { _id: userId },
        update: { $addToSet: { followers: myID } },
        options: { new: true }
    });

    return res.status(200).json({
        message: "Followed successfully"
    });
};
unfollow = async (req: IRequest, res: Response) => {
    const { userId } = req.params;
    const myId = req.user._id;

    const user = await this.useeerModel.findone({
        filter: { _id: userId }
    });

    if (!user) {
        throw new appError("User not found", 404);
    }

    await this.useeerModel.findandUpdate({
        filter: { _id: myId },
        update: { $pull: { following: userId } },
        options: { new: true }
    });

    await this.useeerModel.findandUpdate({
        filter: { _id: userId },
        update: { $pull: { followers: myId } },
        options: { new: true }
    });

    return res.status(200).json({
        message: "Unfollowed successfully"
    });
};
updatePrivacy = async (req: IRequest, res: Response) => {
    const { isPrivate } = req.body;

    if (typeof isPrivate !== "boolean") {
        throw new appError("isPrivate must be boolean", 400);
    }

    const user = await this.useeerModel.findandUpdate({
        filter: { _id: req.user._id },
        update: { isPrivate },
        options: { new: true }
    });

    if (!user) {
        throw new appError("User not found", 404);
    }

    return res.status(200).json({
        message: "Privacy updated successfully",
        isPrivate: user.isPrivate
    });
};
}

export default new authService()
