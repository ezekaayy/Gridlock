import express, { Express, Request, Response } from "express";

import { config } from "dotenv";

import cors from "cors"
import { connectDb } from "./utils/db";
import ProductRouter from "./routes/productRoute";
import routes from "./routes";

const app: Express = express();

config();
const port = process.env.PORT || 3000;

// db connect  
connectDb(); 

// Middlewares
app.use(cors({
    origin: process.env.HOST_URL || "*"
}));

app.use(express.json());

// app.use("/api/porducts", ProductRouter)

app.use("/api", routes)



app.get("/", (req: Request, res: Response) => {
    res.json({success:true, message: "welcome"})
});

app.listen(port, () => {
  console.log(`SERVER IS UP AT THE PORT ${port}`);
});