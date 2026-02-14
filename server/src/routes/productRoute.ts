import { Router } from "express";
import {
  addProduct,
  deleteProduct,
  getMyProducts,
  getProducts,
  updateProduct,
} from "../controllers/productController";
import { verifyToken } from "../utils/middlewares";

const ProductRouter: Router = Router();

ProductRouter.get("/get-products", verifyToken, getProducts);
ProductRouter.post("/add-product", verifyToken, addProduct);
ProductRouter.patch("/update-product/:id", verifyToken, updateProduct);


ProductRouter.get("/get-my-product",verifyToken, getMyProducts);

export default ProductRouter;
