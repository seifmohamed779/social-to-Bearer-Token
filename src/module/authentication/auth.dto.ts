import z from "zod"
import { signupchema } from "./auth.valid.js"

export type signDTO=z.infer<ReturnType<typeof signupchema>>