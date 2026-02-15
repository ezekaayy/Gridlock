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
ProductRouter.get("/get-my-product", verifyToken, getMyProducts);
ProductRouter.post("/add-product", verifyToken, addProduct);
ProductRouter.post("/delete-product/:id", verifyToken, deleteProduct);
ProductRouter.patch("/update-product/:id", verifyToken, updateProduct);


ProductRouter.get("/get-my-product",verifyToken, getMyProducts);

export default ProductRouter;
