import express from "express";
import { pool } from "./config/database.js";
import taskRoutes from "./routes/taskRoutes.js";
import healthRoutes from "./routes/healthRoutes.js";
import versionRoutes from "./routes/versionRoutes.js"
import "dotenv/config";

// Testing the feature/ci-test
const PORT = Number(process.env.PORT) || 3000; 

// Testing the feature/ci-test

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


app.listen(PORT, () => {
    console.log(`Server running on port ${PORT} and http://localhost:${PORT}`);
})