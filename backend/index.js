import express from "express";
import connectDB from "./config/db.js";
import userRouter from "./routes/UserRoute.js";
import cors from "cors";

const app = express();
app.use(express.json());
app.use(
    cors({
        origin: "http://localhost:5173",
        methods: ["GET", "POST"],
    }),
);
app.use("/api/users", userRouter);

app.listen(3000, () => {
    console.log("\nHello from Express.\n");
    //connect to mongodb
    connectDB();
});
