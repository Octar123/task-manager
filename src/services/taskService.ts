import { pool } from "../config/database.js"
import redisClient from "../config/redis.js";

export const createTask = async (title: string) =>  {
    const result = await pool.query(
        "INSERT INTO tasks (title) VALUES ($1) RETURNING *",
        [title]
    );
    if(redisClient.isReady){
        try{
            await redisClient.del('tasks:all');
        }catch(error) {
            console.error("Error while deleting the task from cache:", error);
        }
    }

    return result.rows[0];
}

export const getAllTasks = async () => {
    if(redisClient.isReady){

        try{
            
            const cachedTask = await redisClient.get('tasks:all');
            
            if(cachedTask){
                return JSON.parse(cachedTask);
            }
        }catch(error){
            console.error("Error while fetching the task from cache:", error);
        }
    }
        
    const result = await pool.query(
        "SELECT * FROM tasks ORDER BY id ASC"
    );

    if(redisClient.isReady){

        try{
            await redisClient.set('tasks:all', JSON.stringify(result.rows), {EX: 60});
        }catch(error){
            await redisClient.del('tasks:all');
            console.error("Error while setting the task in cache:", error);
        }
    }

    return result.rows;
}

export const getSingleTask = async (id: string) => {
    const result = await pool.query(
        "SELECT * FROM tasks WHERE id=$1",
        [id]
    );

    return result.rows[0];
}

export const patchSingleTask = async (updates: string[], values:(string | number)[]) => {
    const query = `
            UPDATE tasks
            SET ${updates.join(", ")}
            WHERE id=$${values.length}
            RETURNING *;
        `;
    const result = await pool.query(query, values);

    if(result.rowCount === 0){
        return null;
    }

    if(redisClient.isReady){
        try{
            await redisClient.del('tasks:all');
        }catch(error) {
            console.error("Error while deleting the task from cache:", error);
        }
    }

    return result.rows[0];
}

export const deleteSingleTask = async (id:string) => {
    const result = await pool.query(
        "DELETE FROM tasks WHERE id=$1 RETURNING *;",
        [id]
    );

    if(result.rowCount === 0){
        return null;
    }

    if(redisClient.isReady){
        try{
            await redisClient.del('tasks:all');
        }catch(error) {
            console.error("Error while deleting the task from cache:", error);
        }
    }

    return result.rows[0];
}