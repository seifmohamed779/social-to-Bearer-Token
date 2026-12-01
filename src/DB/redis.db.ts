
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
    set = async ({ key, value, ttl }: { key: string; value: string | number; ttl?: number }) => {
        const val = String(value)
        return ttl ? this.redisClient.setEx(key, ttl, val) : this.redisClient.set(key, val)
    }

    get = async (key: string) => this.redisClient.get(key)

    del = async (key: string | string[]) => this.redisClient.del(key)

    ttl = async (key: string) => this.redisClient.ttl(key)

    expire = async (key: string, seconds: number) => this.redisClient.expire(key, seconds)

    incr = async (key: string) => this.redisClient.incr(key)

    exists = async (key: string) => (await this.redisClient.exists(key)) === 1
}

export const redisService = new RedisServ()
