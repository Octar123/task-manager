import express from "express";
import { pool } from "./config/database.js";
import taskRoutes from "./routes/taskRoutes.js";

pool.query("SELECT NOW()")
    .then(result => {
        console.log("Database connected:", result.rows[0]);
    })
    .catch(error => {
        console.error("Database connection failed:", error);
    });

interface Task {
    id: number;
    title: string;
    status: TypeStatus;
}

type TypeStatus = "pending" | "in-progress" | "completed";

const app = express();
app.use(express.json());

let counter = 1;
const tasks:Task[] = [];

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);

    next();
});

app.use("/api/tasks", taskRoutes);

app.get("/", (req, res) => {
    res.send("Welcome to Taskflow API");
});


app.delete("/api/tasks/:id", async (req, res) => {
    try{
        const id = req.params.id;

        if(!/^\d+$/.test(id) || BigInt(id) <= 0n) {
            return res.status(400).json({
                success: false,
                message: "Invalid task ID"
            });
        }

        const result = await pool.query(
            "DELETE FROM tasks WHERE id=$1 RETURNING *;",
            [id]
        );

        if(result.rows.length > 0){
            return res.json({
                success: true,
                message: "Task deleted successfully",
                data: result.rows[0]
            });
        }else{
            return res.status(404).json({
                success: false,
                message: "No Task Found"
            })
        }

    } catch(error){
        console.error("Database error:", error);

        res.status(500).json({
            success: false,
            message: "Internal server error"
        });
    }
});

app.listen(3000, () => {
    console.log("Server running on port 3000 and http://localhost:3000");
})