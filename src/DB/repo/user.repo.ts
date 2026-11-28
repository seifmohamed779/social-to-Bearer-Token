import { Model } from "mongoose";
import { IUSER } from "../../common/interface/user.interface.js";
import { userModel } from "../model/user.model.js";
import { DbRepo } from "./base.repo.js";


class UserRepo extends DbRepo<IUSER>{
    constructor(public readonly model:Model<IUSER>=userModel){
        super(model)
    }
}
export default new UserRepo()
