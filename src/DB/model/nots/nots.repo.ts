import { Model } from "mongoose"
import { DbRepo } from "../../repo/base.repo.js"
import notModel, { Inotficiton } from "./nots.model.js"

class notRepo extends DbRepo<Inotficiton>{
    constructor(public readonly model:Model<Inotficiton>=notModel){
        super(model)

}
}

export default new notRepo()