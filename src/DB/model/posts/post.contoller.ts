import { Router } from "express";
import { authentication } from "../../../middleware/authen.js";
import postServices from "./post.services.js";

const postRouter=Router()
postRouter.post("/create",authentication,postServices.createPost)
postRouter.get("/getAll",authentication,postServices.getPosts)
postRouter.get("/getPost",authentication,postServices.getPostByID)
postRouter.patch("/update",authentication,postServices.updatePost)
postRouter.patch("/delete",authentication,postServices.deletePost)
export default postRouter