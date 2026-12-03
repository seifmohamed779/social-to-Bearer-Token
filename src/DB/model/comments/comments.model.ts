import mongoose, { Types } from "mongoose";

export interface Icomment{
    content:string,
    createdBy:Types.ObjectId,
    postId: Types.ObjectId,
    likes:Types.ObjectId[],
    reply:Types.ObjectId[],
    attachments?:string
}
const commentSchema=new mongoose.Schema<Icomment>({
    content:{
        type:String,
        required:true,
        trim:true
    },
    attachments:{
        type:String,
    },
    createdBy:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"User",
        required:true
    },
    postId:{
        ref:"Post",
        type:mongoose.Schema.Types.ObjectId,
        required:true
    },
    likes: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "User"
    }],
    reply: [{
        type: mongoose.Schema.Types.ObjectId,
        ref: "Comment"
    }],
},{ timestamps:true,
    strictQuery:true
})
const commentModel=mongoose.models.Comment||mongoose.model<Icomment>("Comment",commentSchema)
export default commentModel