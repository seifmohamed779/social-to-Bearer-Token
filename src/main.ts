import express, { NextFunction, Request, Response } from "express"
import { globalerrMiddel } from "./middleware/error.middle.js"
import authRouter from "./module/authentication/auth.controller.js"
import { dbConnection } from "./DB/connection.db.js"
import { redisService } from "./DB/redis.db.js"
import { S3Services } from "./common/services/s3.services.js"
import { pipeline } from "stream/promises"
import notficitionServices from "./common/services/notficition.services.js"
import postRouter from "./DB/model/posts/post.contoller.js"
import commentRouter from "./DB/model/comments/comments.controller.js"
async function bootstrap(){
const app=express()
app.use(express.json())
await dbConnection()
await redisService.connectRedis()
app.use("/user",authRouter)
app.use("/post",postRouter)
app.use("/comment",commentRouter)
app.get("/upload/*path",async(req:Request,res:Response,next:NextFunction)=>{
    const{path}=req.params as {path:string[]}
    const key=path.join("/")
    const {download}=req.query
    const result=await new S3Services().getFile(key)
    const stream=result.Body as NodeJS.ReadableStream
    res.setHeader("type",result.ContentType!)
    res.setHeader("policy","cross-origin")
    if(download&&download=="true"){
        res.setHeader("content",`attachment;filename="${path.pop()}"`)
        pipeline(stream,res)
    }
})
app.post('/send-not',async(req:Request,res:Response,next:NextFunction)=>{
    console.log(req.body);
    await notficitionServices.sendNots({
        token:req.body.token,
        data:{
            title:"New notficition",
            body:"new not here from seifff "
        }
    })
    
})
app.use(globalerrMiddel)
app.listen(3000,()=>{
    console.log("server is running");
    
})
}
bootstrap()
console.log("New Version")