import { Model } from "mongoose";
import postModel, { IPost } from "./post.model.js";
import { DbRepo } from "../../repo/base.repo.js";

class PostRepo extends DbRepo<IPost>{
    constructor(public readonly model:Model<IPost>=postModel){
        super(model)
    }
}
export default new PostRepo()