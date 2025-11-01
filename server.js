import dotenv from "dotenv";
import colors from "colors";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import userRouter from "./route/user.js";

// initialization 
const app = express();

// set middlewares
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors());
app.use(cookieParser());

// set environment vars
dotenv.config();
const PORT = process.env.PORT || 9090;

// routing
app.use("/api/v1/user", userRouter)

// app listen
app.listen(PORT, () => {
    console.log(`server is runing on port ${PORT}`.bgGreen.black)
});
