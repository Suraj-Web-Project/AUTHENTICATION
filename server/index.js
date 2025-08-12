import express from "express";
import dotenv from "dotenv";
dotenv.config();
import connectDB from "./config/db.js";
import authRouter from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";
import cors from "cors";
let app = express();
let port = process.env.PORT || 4000;

app.use(express.json());            //  it is middleware it use when we do post method
app.use(cookieParser());                     // it pares the token into cookie.
app.use(
  cors({
    origin: "http://localhost:5173",               // React URL..
    credentials: true,                 // it allow the cookies to pass
  })
); // it is a middleware for select the origin

app.use("/api", authRouter);

app.listen(port, () => {
  connectDB();
  console.log(`server is started at ${port}`);
});
