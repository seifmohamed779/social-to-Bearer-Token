import { NextFunction, Response } from "express";
import { S3Services } from "../../../common/services/s3.services.js";
import { IRequest } from "../../../middleware/authen.js";
import commentRepo from "./comment.repo.js";
import postRepo from "../posts/post.repo.js";
import appError from "../../../common/types/error.types.js";
import { AllowComment, Availability } from "../../../enums/post.enum.js";
import userRepo from "../../repo/user.repo.js";
import { Types } from "mongoose";

class CommentServices{
    private readonly commentModel=commentRepo
    private readonly s3services = new S3Services();
    constructor(){}

    createComment=async(req:IRequest,res:Response,next:NextFunction)=>{
        const{content,postId}=req.body
        const post=await postRepo.findone({
            filter:{
            id:new Types.ObjectId(postId),
            allowComment:AllowComment.allow
            }
        })
        if(!post)
            throw new appError("post not found",404)
        const comment=await commentRepo.create({
            content,
            postId,
            createdBy:req.user._id
        })
        return res.json({message:"comment created",comment})
    }
    GetAll=async(req:IRequest,res:Response,next:NextFunction)=>{
        const{postId}=req.body
        const post=await postRepo.find({
            filter:{
            id:new Types.ObjectId(postId)
            }
        })
        if(!post)
            throw new appError("post not found",404)
        return res.json({message:"all comments in the post",post})
    }
    GetSignle=async(req:IRequest,res:Response,next:NextFunction)=>{
        const{commentId}=req.body
        const comment=await commentRepo.find({
            filter:{
            id:new Types.ObjectId(commentId)
            }
        })
        if(!comment)
            throw new appError("post not found",404)
        return res.json({message:"comment is",comment})
    }
    deleteComment=async(req:IRequest,res:Response,next:NextFunction)=>{
        const{commentId}=req.body
        const comment=await commentRepo.findone({
            filter:{
            id:new Types.ObjectId(commentId),
            }
        })
            if(!comment){
                throw new appError("Comment not found",403)
            }
        const post=await postRepo.findone({
            filter:{
                id:comment.postId
            }
        })
        if (
        comment.createdBy.toString() !== req.user._id.toString() &&
        post?.createdBy.toString() !== req.user._id.toString()
    )
        throw new appError("you are not allowed to delete this comment", 403)
    await commentRepo.findAndDel({
        filter: {
            id: new Types.ObjectId(commentId)
        }
    })
    return res.json({ message: "deleted comment" })
}
    UpdateComment = async (req: IRequest, res: Response, next: NextFunction) => {
    const { commentId, content } = req.body
    const comment = await commentRepo.findandUpdate({
        filter:{
            id: new Types.ObjectId(commentId),
            createdBy: req.user._id
        },
        update: {
            content
        }
    })
    if (!comment)
        throw new appError("comment not found",404)
    return res.json({ message: "comment updated successfully", comment })
}
}
export default new CommentServices()