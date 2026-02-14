import { Router } from "express";
import ProductRouter from "./productRoute";
import authRouter from "./authRoute";

const routes: Router = Router();

routes.use("/product", ProductRouter);
routes.use("/auth", authRouter);

export default routes;
