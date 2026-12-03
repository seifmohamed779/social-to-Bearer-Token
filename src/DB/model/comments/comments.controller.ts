import { Router } from "express";
import { authentication } from "../../../middleware/authen.js";
import commentsServices from "./comments.services.js";
const commentRouter=Router()
commentRouter.post("/create",authentication,commentsServices.createComment)
commentRouter.get("/getAll",authentication,commentsServices.GetAll)
commentRouter.get("/getcomment",authentication,commentsServices.GetSignle)
commentRouter.patch("/update",authentication,commentsServices.UpdateComment)
commentRouter.patch("/delete",authentication,commentsServices.deleteComment)
export default commentRouter