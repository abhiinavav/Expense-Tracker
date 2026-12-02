
import express from "express";
import connectDB from "./config/database.js";
import dotenv from "dotenv";
import cors from "cors";
import router from "./routes/expenseroutes.js";

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);

// Database connection
connectDB();

// Routes
app.use(router);

// Server


app.listen(9000, () => {
  console.log("Server is running on port");
});
