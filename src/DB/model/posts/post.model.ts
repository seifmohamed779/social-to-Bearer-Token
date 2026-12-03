import mongoose, { Types } from "mongoose"
import { AllowComment, Availability } from "../../../enums/post.enum.js"


export interface IPost{
    content:string,
    attachments:string[],
    createdBy:Types.ObjectId,
    folderId:string,
    tags:Types.ObjectId[],
    likes:Types.ObjectId[],
    allowComment:AllowComment,
    availabe:Availability
}
const postSchema=new mongoose.Schema<IPost>({
content:{type:String,required:function(this:IPost){return !this?.attachments.length},
trim:true
},
attachments:[String],
folderId:{type:String,trim:true},
createdBy:{type:Types.ObjectId,ref:"User",required:true},
likes:[{type:Types.ObjectId,ref:"User"}],
tags:[{type:Types.ObjectId,ref:"User"}],
allowComment:{type:String,enum:AllowComment,default:AllowComment.allow},
availabe:{type:String,enum:Availability,default:Availability.public},


},{
    timestamps:true,
    strictQuery:true

})
const postModel=mongoose.models.Post||mongoose.model<IPost>("Post",postSchema)
export default postModel
