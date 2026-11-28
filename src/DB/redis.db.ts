
import { createClient } from "redis"
import type { RedisClientType } from "redis"
import { REDIS_URL } from "../config/config.js"

export class RedisServ {
    private readonly redisClient: RedisClientType

    constructor() {
        this.redisClient = createClient({
            url: REDIS_URL
        })
    }

    connectRedis = async () => {
        try {
            await this.redisClient.connect()
            console.log("Redis Connected")

        } catch (error) {
            console.log("Redis Failed")
            console.log({ error })
            throw error
        }
    }
}

export const redisService = new RedisServ()
