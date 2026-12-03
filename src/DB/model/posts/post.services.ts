import { NextFunction, Request, Response } from "express";
import postRepo from "./post.repo.js";
import { S3Services } from "../../../common/services/s3.services.js";
import { IRequest } from "../../../middleware/authen.js";
import appError from "../../../common/types/error.types.js";
class postServices{
private readonly postModel=postRepo
    private readonly s3services = new S3Services();
    constructor() {}
createPost=async(req:IRequest,res:Response,next:NextFunction)=>{
    const{content,tags,availabe,attachments,allowComment}=req.body
    const post=await postRepo.create({
        content,
        attachments,
        tags,
        allowComment,
        createdBy:req.user._id
    })
    return res.status(201).json({
            message: "Post created successfully",
            post
        });
}
getPosts=async(req:IRequest,res:Response,next:NextFunction)=>{
    const Get=await postRepo.find({
        filter:{
            createdBy:req.user._id
        }
    })
    if(!Get){
        throw new appError("Posts Not found",403)
    }
    res.json({message:"posts founded",Get})
}
getPostByID=async(req:IRequest,res:Response,next:NextFunction)=>{
    const Get=await postRepo.findID({
    id:req.params.id
    })
    if(!Get){
        throw new appError("Post not found",404)
    }
    return res.json({
        message:"post Found Success",
        Get
    })
}
updatePost=async(req:IRequest,res:Response,next:NextFunction)=>{
    const{content,tags,availabe,attachments,allowComment}=req.body
    const update=await postRepo.findandUpdate({
        filter:{
            _id:req.params.id,
            createdBy:req.user._id
        },
        update:{
            content,
            tags,
            attachments,
            allowComment,
            availabe
        },
        options:{
            new:true,
            runValidators:true
        }
    })
    if(!update){
        throw new appError("Post not found",402)
    }
    return res.json({message:"Post updated",post:update})
}
deletePost=async(req:IRequest,res:Response,next:NextFunction)=>{
    const post=await postRepo.findAndDel({
        filter:{
        _id:req.params.id,
        createdBy:req.user._id
        }
    })
    if(!post) throw new appError("post not found or you not the error",404)
    return res.json({message:"post deleted success"})    
}
likePost=async(req:IRequest,res:Response,next:NextFunction)=>{
    const {postId}=req.params
    const post=await postRepo.findone({
        filter:{
            _id:postId
        }
    })
    if(!post) throw new appError("post not found",404)
    const isLike=post.likes.some((id)=>id.toString()==req.user._id.toString())
    const UpdateQuery=isLike?
    {$pull:{likes:req.user._id}}    
    :{$addToSet:{likes:req.user._id}}
    const data=await postRepo.findandUpdate({
        filter:{i_d:postId},
        update:UpdateQuery,
        options:{
            new:true
        }
    })
    return {
        message:isLike?"post unlike":"post like",
        data
    }
}
}
export default new postServices()