import mongoose, { HydratedDocument } from "mongoose";
import { AccessEnum, GenderEnum } from "../../enums/user.enum.js";
import { IUSER } from "../../common/interface/user.interface.js";
import { hashSync } from "bcrypt";
import sendEmail from "../../common/services/email.services.js";
export const userSchema=new mongoose.Schema<IUSER>({
    firstName:{
    type:String,
    minlength:2,
    maxlength:16,
    required:false
    },
    lastName:{
    type:String,
    minlength:2,
    maxlength:16,
    required:false
    },
    email:{
    type:String,
    lowerCase:true,
    required:true,
    trim:true,
    unique:true,
    },
    password:{
    type:String,
    required:true
    },
    phone:{
    type:String,
    },
    role:{
    type:Number,
    enum:AccessEnum,
    default:AccessEnum.USER
    },
    gender:{
    type:Number,
    enum:GenderEnum,
    default:GenderEnum.MALE,
    },
    DOB:{
        type:String
    },
    confirmEmail:{
        type:Boolean,
        default:false
    },
    profilePic:String,
    coverPic:[String],
    DeletedAt:Date,
    changeTime:Date,
    followers:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Users"
    }],
    following:[{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Users"
    }],
    isPrivate: {
    type: Boolean,
    default: false
},
},

{
    timestamps:true,
    strictQuery:true,
    optimisticConcurrency:true,
    toJSON:{
        virtuals:true
    }
})
userSchema.virtual("userName").get(function(){
    return `${this.get("firstName")}${this.get("lastName")}`
})
userSchema.virtual("userName").set(function(value){
    const[firstName,lastName]=value.split(" ")
    this.set({firstName,lastName})
})
// userSchema.pre("save", function (this:HydratedDocument<IUSER&{lastNew:Boolean}>) {
//     console.log("pre save");
//     console.log(this.isNew);
//     this.lastNew=this.isNew; 
//     console.log(this.modifiedPaths());
//     if(this.modifiedPaths().includes("lastName")){
//         this.password = hashSync(this.password, 12);
//     }
// });
// userSchema.post("save", async function () {
//     console.log("post save");
//     const that=this as HydratedDocument<IUSER&{lastNew:Boolean}>
//     if(that.lastNew){
//     await sendEmail({ to: this.email, subject: "confirm Email" });
//     }
// });
    userSchema.pre(["findOne","find"],async function () {
        console.log("pre find");
        console.log(this.getQuery());
        const query=this.getQuery()
        const{paranoid,...rest}=query
        if(paranoid==true){
            this.setQuery({...rest}) 
        }
        else{
            this.setQuery({...rest,isDeleted:{$exists:false}})
        }

    });
    export const userModel=mongoose.model<IUSER>("Users",userSchema)