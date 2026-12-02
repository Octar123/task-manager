import { createTask, getAllTasks, getSingleTask, patchSingleTask, deleteSingleTask } from "../services/taskService.js";
import type { Request, Response } from "express";
import { isValidTaskId } from "../utils/validator.js";

interface CreateTaskBody{
    title: string;
}

type TypeStatus = "pending" | "in-progress" | "completed";

interface PatchTaskBody{
    title?: string;
    status?: TypeStatus;
}

export const createTaskController = async (req:Request<any, any, CreateTaskBody>, res:Response) => {
    const data = req.body ?? {};

    if(!data.title || typeof data.title !== "string" || !data.title.trim()) {
        return res.status(400).json({
            success: false,
            message: "Title is required"
        });
    }

    try{

        const newTask = await createTask(data.title.trim());
        
        return res.status(201).json({
            success: true,
            message: "Task created",
            data: newTask
        });
    }catch(error){
        console.error("Error creating task:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}

export const getAllTaskController = async (req: Request, res: Response) => {
    try{
        const allTasks = await getAllTasks();

        return res.json({
            success: true,
            data: allTasks
        });
    }catch(error){
        console.error("Error fetching tasks:", error);

        return res.status(500).json({
            success: false,
            message: "Internal Server Error"
        })
    }
}

export const getSingleTaskController = async (req: Request<{id:string}>, res: Response) => {
    try{
        const id = req.params.id;

        if(!isValidTaskId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID"
            })
        }

        const singleTask = await getSingleTask(id);

        if(singleTask){
            res.json({
                success: true,
                data: singleTask
            });
        }
        res.status(404).json({
            success: false,
            message: "Task not found"
        });
        
    } catch(error){
        console.error("Error fetching task:", error);

        res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}

export const patchSingleTaskController = async (req: Request<{id: string}, any, PatchTaskBody>, res: Response) => {
    try{
        const id = req.params.id;

        const data = req.body;

        if(data === null  || typeof data !== 'object' || Array.isArray(data)){
            return res.status(400).json({
                success: false,
                message: "Request body must be json object"
            });
        }

        if(!isValidTaskId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID"
            });
        }

        const updates: string[] = [];
        const values: (string | number)[] = [];

        const allowedFields = ["title", "status"];
        
        const hasTitle = Object.hasOwn(data, "title");
        const hasStatus = Object.hasOwn(data, "status");

        const invalidFields = Object.keys(data).filter(
            key => !allowedFields.includes(key)
        );

        if(invalidFields.length > 0){
            return res.status(400).json({
                success: false,
                message: "Unsupported fields provided"
            })
        }

        if(hasTitle){
            if(typeof data.title !== "string" || !data.title.trim()){
                return res.status(400).json({
                    success: false,
                    message: "Title must be non-empty field"
                });
            }
            values.push(data.title.trim());
            updates.push(`title=$${values.length}`);
        }

        if(hasStatus){
            if(typeof data.status !== 'string' || !["pending", "in-progress", "completed"].includes(data.status)){
                return res.status(400).json({
                    success: false,
                    message: "Invalid status"
                })
            }
            values.push(data.status);
            updates.push(`status=$${values.length}`);
        }

        if(updates.length === 0){
            return res.status(400).json({
                success: false,
                message: "At least one field needs to be provided"
            });
        }

        values.push(id);

        const patchedSingleTask = await patchSingleTask(updates, values);

        if(patchedSingleTask) {
            res.json({
                success: true,
                data: patchedSingleTask
            });
        }else{
            res.status(404).json({
                success: false,
                message: "Task not found"
            });
        }
    }catch(error){
        console.error("Error Updating task:", error);

        res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}

export const deleteSingleTaskController = async (req: Request<{id: string}>, res: Response) => {
    try{
        const id = req.params.id;

        if(!isValidTaskId(id)) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID"
            });
        }

        const deletedTask = await deleteSingleTask(id);

        if(deletedTask){
            return res.json({
                success: true,
                message: "Task deleted successfully",
                data: deletedTask
            });
        }else{
            return res.status(404).json({
                success: false,
                message: "No Task Found"
            })
        }        
    }catch(error){
        console.error("Error Deleting the task:", error);

        res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
}