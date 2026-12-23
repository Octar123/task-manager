import { pool } from "../config/database.js";
import redisClient from "../config/redis.js";

export const checkDatabaseConnection = async ():Promise<void> => {
    await pool.query("SELECT 1");
}

export const checkRedisConnection = ():boolean => {
    return redisClient.isReady;
}