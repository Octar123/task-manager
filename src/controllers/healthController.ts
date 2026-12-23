import type { Request, Response } from "express";
import { checkDatabaseConnection, checkRedisConnection } from "../services/healthService.js";

export const checkHealthController = async (_req:Request, res:Response) => {
    try{

        await checkDatabaseConnection();

        if(checkRedisConnection()){
            res.status(200).json({
                status: "healthy",
                services: {
                    database: "connected",
                    redis: "connected"
                }
            });
        }else{
            res.status(200).json({
                status: "degraded",
                services: {
                    database: "connected",
                    redis: "disconnected"
                }
            })
        }
        
    } catch(error) {
        console.error("Error Connecting Database:", error);

        res.status(503).json({
            status: "unhealthy",
            services: {
                database: "disconnected",
                redis: "disconnected"
            }
        })
    }
}