import { Model } from "mongoose"
import { DbRepo } from "../../repo/base.repo.js"
import commentModel, { Icomment } from "./comments.model.js"

class CommentRepo extends DbRepo<Icomment>{
    constructor(public readonly model:Model<Icomment>=commentModel){
        super(model)

}
}

export default new CommentRepo()