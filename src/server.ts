import "./instrumentation.js";
import {connectRedis} from "./config/redis.js";
import express from "express";
import { pool } from "./config/database.js";
import taskRoutes from "./routes/taskRoutes.js";
import healthRoutes from "./routes/healthRoutes.js";
import versionRoutes from "./routes/versionRoutes.js"

// Testing the feature/ci-test
const PORT = Number(process.env.PORT) || 3000; 

// Testing the feature/ci-test


const app = express();
app.use(express.json());

app.use((req, res, next) => {
    console.log(`${req.method} ${req.url}`);

    next();
});

app.use("/api/tasks", taskRoutes);
app.use("/health", healthRoutes);
app.use("/api/version", versionRoutes);

app.get("/", (req, res) => {
    res.send("Welcome to Taskflow API");
});

async function startServer(): Promise<void> {
    try{
        const result = await pool.query("SELECT NOW()");
        console.log("Database connected:", result.rows[0]);

        try{
            await connectRedis();
            console.log("Redis connected successfully");
        }catch(error){
            console.warn("Redis unavailable. Continue without cache:", error);
        }
        

        app.listen(PORT, () => {
            console.log(`Server running on port ${PORT} and http://localhost:${PORT}`);
        });
    } catch (error) {
        console.error("Pailed to start server:", error);
        process.exit(1);
    }
}

startServer();
