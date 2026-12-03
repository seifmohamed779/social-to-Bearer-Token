import type{ Model, QueryOptions, UpdateQuery } from "mongoose";
import { ProjectionType } from "mongoose";
import { QueryFilter } from "mongoose";

export abstract class DbRepo<T>{
    create=async (data:Partial<T>)=> {
    return await this. model.create([data])
    }
    constructor(public readonly model:Model<T>){}
findone=async ({filter,projection,options}:{
    filter:QueryFilter<T>,
    projection?:ProjectionType<T>,
    options?:QueryOptions<T>
})=> {
return await this.model.findOne(filter,projection,options)
}
find=async ({filter,projection,options}:{
    filter?:QueryFilter<T>,
    projection?:ProjectionType<T>,
    options?:QueryOptions<T>
})=> {
return await this.model.find(filter,projection,options)
}
// find=async function findOneDoc({model,filter={},select}={})=> {
// return await this.model.findOne(filter,select)
// }
findID=async ({id,options}:{
    id:any,
    options?:QueryOptions<T>
})=> {
return await this.model.findById(id,options)
}
findAndDel = async ({filter,options}:{
    filter:QueryFilter<T>,
    options?:QueryOptions
}) => {
    return await this.model.findByIdAndDelete(filter,options)
}
findandUpdate=async({filter,update,options={}}:{
    filter:QueryFilter<T>,
    update:UpdateQuery<T>,
    options?:QueryOptions<T>
})=>{
    return await this.model.findOneAndUpdate(filter,update,options,
    )
}
}


