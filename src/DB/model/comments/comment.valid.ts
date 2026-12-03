import z from "zod";
import { generalRules } from "../../../common/genralRules.js";

export const createCommentSchema={
    body:z.strictObject({
        content:z.string().min(1)
    }),
    params:z.strictObject({
        postId:generalRules.id
    })
}
export const updateCommentSchema = {
    body: z.strictObject({
        content: z.string().min(1).trim()
    }),
    params: z.strictObject({
        id: generalRules.id
    })
};