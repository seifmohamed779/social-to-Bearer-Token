import { GetObjectCommand, ObjectCannedACL, PutObjectCommand, S3Client } from "@aws-sdk/client-s3";
import { ACCESS_KEY, ACCESS_PASS, PUCKET, REGION } from "../../config/config.js";
import { StoreEnum } from "../../enums/multer.js";
import{ createReadStream } from"node:fs"
import { randomUUID } from "node:crypto";
import { Upload } from "@aws-sdk/lib-storage";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

export class S3Services{
    private readonly client:S3Client
    constructor()
    {
        this.client=new S3Client({
            region:REGION,
            credentials:{
            accessKeyId:ACCESS_KEY,
            secretAccessKey:ACCESS_PASS
            }
        })
    }
    async uploadFile({
        ACL=ObjectCannedACL.private,
        storeTypes=StoreEnum.memory,
        file,
        path

    }:{
            ACL?:ObjectCannedACL,
            storeTypes?:StoreEnum,
            file:Express.Multer.File,
            path:string
        }){
        const command=new PutObjectCommand({
            Bucket:PUCKET,
            ACL,
            Key:`social ${path}/${randomUUID()}__${file.originalname}`,
            Body:storeTypes===StoreEnum.memory?file.buffer:createReadStream(file.path),
            ContentType:file.mimetype
        })
        await this.client.send(command)
        return command.input.Key
    }
    async uploadBig({
        ACL=ObjectCannedACL.private,
        storeTypes=StoreEnum.memory,
        file,
        path="general"
    }:{
            ACL?:ObjectCannedACL,
            storeTypes?:StoreEnum,
            file:Express.Multer.File,
            path?:string
    })
    {
        const command=new Upload({
            client:this.client,
            params:{
                Bucket:PUCKET,
                ACL,
                Key:`social ${path}/${randomUUID()}__${file.originalname}`,
            Body:storeTypes===StoreEnum.memory?file.buffer:createReadStream(file.path),
            ContentType:file.mimetype

            }
        })
        const result=await command.done()
        return result.Key
    }
    async uploadFiles({
        ACL=ObjectCannedACL.private,
        path="General",
        files,
        storeTypes=StoreEnum.disk,
        isLarge=false
    }:
{
    ACL?:ObjectCannedACL,
    path?:string,
    files:Express.Multer.File[],
    storeTypes?:StoreEnum,
    isLarge:boolean

}){
    let key;
    if(isLarge){
        key=await Promise.all(files.map((file)=>{
            return this.uploadBig({file,path,storeTypes,ACL})
        }))
    }
    else{
        key=await Promise.all(files.map((file)=>{
            return this.uploadFile({file,path,storeTypes,ACL})
        }))
    }
    return key
    }
    async getFile(Key:string){
        const command=new GetObjectCommand({
            Key,
            Bucket:PUCKET
        })
        return await this.client.send(command)
    }
    async getUrl({path,filename,ContentType}:{
        path:string,
        filename:string,
        ContentType:string
    }){
        const Key=`social-media/${path}/%${randomUUID()}_${filename}`
        const command=new PutObjectCommand({
            Bucket:PUCKET,
            Key,
            ContentType
        })
        const Url=await getSignedUrl(this.client,command,{expiresIn:600})
        return{Url,Key}
    }
}