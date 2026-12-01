import { NextFunction, Request, Response, Router } from "express";
import authservice from "./auth.services.js";
import resForMatter from "../../middleware/res.middle.js";
import { validi } from "../../middleware/valid.middle.js";
import { signupchema } from "./auth.valid.js";
import { multerCloud } from "../../middleware/multer.middle.js";
import { authentication } from "../../middleware/authen.js";

const authRouter=Router()
authRouter.post("/signup",validi(signupchema),resForMatter(async(req:Request,res:Response,next:NextFunction)=>{
const result=await authservice.signup(req,res,next)
return {status:201,message:"created",data:result}
})
)
// authRouter.post("/test",multerCloud({}).single("attachment") ,authservice.Test);
authRouter.post("/login",authservice.signin)
authRouter.get("/profile",authentication,authservice.profile)
authRouter.get("/confirm",authservice.confirmEmail)
authRouter.patch("/update",authentication,authservice.updateProfile)
authRouter.patch("/follow/:userID",authentication,authservice.follow)
authRouter.patch("/unfollow/:userID",authentication,authservice.unfollow)
authRouter.patch("/privacy", authentication, authservice.updatePrivacy);
// })
// )
export default authRouter