
import express from "express";
import connectDB from "./config/database.js";
import dotenv from "dotenv";
import cors from "cors";
import router from "./routes/expenseroutes.js";

dotenv.config();

const app = express();


app.use(express.json());

app.use(
  cors({
    origin: "http://localhost:5173",
  })
);


connectDB();


app.use(router);




app.listen(9000, () => {
  console.log("Server is running on port");
});
