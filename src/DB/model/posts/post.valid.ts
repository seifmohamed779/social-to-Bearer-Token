import * as z from "zod";
import { AllowComment, Availability } from "../../../enums/post.enum.js";
import { generalRules } from "../../../common/genralRules.js";

export const createPostSchema = {
    body: z.strictObject({
        content: z.string().min(1).trim().optional(),
        attachments: z.array(generalRules.file).optional(),
        allowComment: z.enum(AllowComment).default(AllowComment.allow),
        availability: z.enum(Availability).default(Availability.public),
        tags: z.array(generalRules.id).optional(),

    }).superRefine((args, ctx) => {

        if (!args.content && !args.attachments?.length) {
            ctx.addIssue({
                code: "custom",
                message: "content is required",
                origin: ["content"]
            });
        }

        if (args.tags?.length) {
            const uniqueTags = new Set(args.tags);

            if (args.tags.length !== uniqueTags.size) {
                ctx.addIssue({
                    code: "custom",
                    message: "id duplicates",
                    origin: ["tags"]
                });
            }
        }
    })
};

export const UpdatePost = {
    body: z.strictObject({
        content: z.string().min(1).trim().optional(),
        attachments: z.array(generalRules.file).optional(),
        allowComment: z.enum(AllowComment).default(AllowComment.allow),
        availability: z.enum(Availability).default(Availability.public),
        tags: z.array(generalRules.id).optional(),
        removeFiles: z.array(z.string()).optional()

    }).superRefine((args, ctx) => {

        if (!args.content && !args.attachments?.length) {
            ctx.addIssue({
                code: "custom",
                message: "content is required",
                origin: ["content"]
            });
        }

        if (args.tags?.length) {
            const uniqueTags = new Set(args.tags);

            if (args.tags.length !== uniqueTags.size) {
                ctx.addIssue({
                    code: "custom",
                    message: "id duplicates",
                    origin: ["tags"]
                });
            }
        }
    })
};