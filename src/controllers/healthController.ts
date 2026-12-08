import type { Request, Response } from "express";
import { checkDatabaseConnection } from "../services/healthService.js";

export const checkDatabaseConnectionController = async (_req:Request, res:Response) => {
    try{

        await checkDatabaseConnection();
        
        res.status(200).json({
            status: "healthy",
            database: "connected"
        });
    } catch(error) {
        console.error("Error Connecting Database:", error);

        res.status(503).json({
            status: "unhealthy",
            database: "disconnected"
        })
    }
}