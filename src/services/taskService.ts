import { pool } from "../config/database.js"

export const createTask = async (title: string) =>  {
    const result = await pool.query(
        "INSERT INTO tasks (title) VALUES ($1) RETURNING *",
        [title]
    );

    return result.rows[0];
}

export const getAllTasks = async () => {
    const result = await pool.query(
        "SELECT * FROM tasks ORDER BY id ASC"
    );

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

    return result.rows[0];
}

export const deleteSingleTask = async (id:string) => {
    const result = await pool.query(
        "DELETE FROM tasks WHERE id=$1 RETURNING *;",
        [id]
    );

    return result.rows[0];
}