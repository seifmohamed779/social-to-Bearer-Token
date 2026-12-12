import mongoose, { Types } from "mongoose";

export interface Inotficiton{
notification_id: Types.ObjectId,
recipient_id: Types.ObjectId,
sender_id:Types.ObjectId,
type: string,
target_id: Types.ObjectId,
is_read: boolean,
}
const notficitionSchema=new mongoose.Schema<Inotficiton>({
    notification_id:{
        type:mongoose.Schema.Types.ObjectId,
        required:true
    },
    recipient_id:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"User"
    },
    sender_id:{
        type:mongoose.Schema.Types.ObjectId,
        required:true,
        ref:"User"
    },
    type:{
        type:String,
        required:true
    },
    target_id:{
        type:mongoose.Schema.Types.ObjectId,
        required:true
    },
    is_read:{
        type:Boolean,
        default:false
    }
},
{ timestamps:true,
strictQuery:true
})
const notModel=mongoose.models.notficition||mongoose.model<Inotficiton>("notficition",notficitionSchema)
export default notModel