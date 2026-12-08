import type { Request, Response } from "express"

export const versionController = (req:Request, res:Response) => {
    return res.json({
        application: "TaskFlow",
        version: "1.0.0"
    })
}