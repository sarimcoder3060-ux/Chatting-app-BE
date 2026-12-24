import dotenv from "dotenv";
dotenv.config();


import connectDb from "./src/db/connectDb.js";
import { app } from "./src/app.js";

// connect database


await connectDb();

// export express app
export default app;
