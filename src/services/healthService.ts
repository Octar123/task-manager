import { pool } from "../config/database.js";

export const checkDatabaseConnection = async ():Promise<void> => {
    await pool.query("SELECT 1");
}