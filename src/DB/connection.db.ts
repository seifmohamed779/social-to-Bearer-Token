import mongoose from "mongoose";
import { DB_URL } from "../config/config.js";

export async function dbConnection() {
    try {
        await mongoose.connect(DB_URL)
        console.log("DB connection Sucess");
        
    } catch (error) {
        console.log("DB connection Faile");
        throw error        
    }
}