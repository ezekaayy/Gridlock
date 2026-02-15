import { Request, Response } from "express";
import { Product } from "../models/Products";
import { ROLES } from "../utils/roles";

import { ApiResponse, ErrorResponse } from "../types/response";
import { getErrorMessage } from "../utils/errors";
import { SendError, sendSuccess } from "../utils/responseHelper";

export const getProducts = async (req: Request, res: Response) => {
  if (!req.role) {
    return SendError(res, "Role not found", "INTERNAL_SERVER_ERROR", 401);
  }

  try {
    const products = await Product.find();
    if (products.length === 0) {
      return SendError(res, "No product found", "PRODUCTS_EMPTY", 404);
    }

    return sendSuccess(res, products, "products found");
  } catch (error: unknown) {
    return SendError(res, error, "INTERNAL_SERVER_ERROR", 500);
  }
};

export const getMyProducts = async (req: Request, res: Response) => {
  try {
    const filter = req.id ? { owner: req.id } : {};
    const products = await Product.find(filter).populate(
      "owner",
      "name email username",
    );

    if (products.length === 0) {
      return SendError(res, "No product found!", "PRODUCT_EMPTY", 404);
    }

    return sendSuccess(res, products, "product found!", 200);
  } catch (error: unknown) {
    return SendError(res, error, "INTERNAL_SERVER_ERROR", 500)
  }
};

export const addProduct = async (req: Request, res: Response) => {
  if (!req.role || !req.id) {
    return SendError(
      res,
      "No access grantes: role not found",
      "NO_ACCESS_GRANTED",
      404,
    );
  }

  if (![ROLES.creator, ROLES.admin].includes(req.role as string)) {
    return SendError(
      res,
      "No access grantes: you are not creator or admin",
      "NO_ACCESS_GRANTED",
      404,
    );
  }

  if (!req.body) {
    return SendError(
      res,
      "Request body is missing or not parsed. Please send product data in the request body.",
      "MISSING_BODY",
      404,
    );
  }
  const { name, publishedDate, description } = req.body;

  try {
    const product = await Product.create({
      name,
      owner: req.id,
      description,
      publishedDate,
    });
    return sendSuccess(res, product, "Product added", 201);
  } catch (error: unknown) {
    return SendError(res, error, "INTERNAL_SERVER_ERROR", 500);
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  if (![ROLES.admin, ROLES.creator].includes(req.role as string)) {
    return SendError(
      res,
      "no Acces granted!, you are not creator or admin",
      "NO_ACCESS_GRANTED",
      401,
    );
  }

  const { id } = req.params;
  const product = await Product.findById(id);

  if (!product) {
    return SendError(res, "No Product found!", "PRODUCT_EMPTY", 404);
  }

  if (product.owner.toString() !== req.id) {
    return SendError(res, "No access granted!", "NO_ACCESS_GRANTED", 401);
  }

  const { name, description } = req.body;
  try {
    const product = await Product.findByIdAndUpdate(
      id,
      {
        ...(name && { name }),
        ...(description && { description }),
        editedAt: new Date(),
      },
      { new: true },
    );

    if (!product) {
      return SendError(res, "No Product found!", "PRODUCT_EMPTY", 401);
    }

    return sendSuccess(res, product, "Product Updated", 201);
  } catch (error: unknown) {
    return SendError(res, error, "INTERNAL_SERVER_ERROR", 500);
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  if (![ROLES.admin, ROLES.creator].includes(req.role as string)) {
    return SendError(
      res, "No access granted: you are not creator or admin",
      "NO_ACCESS_GRANTED",
      401,
    );
  }
  const { id } = req.params;
  if (!id) {
    return SendError(res, "Missing ID parameter", "MISSING_ID", 400);
  }

  const product = await Product.findById(id);
  if (!product) {
    return SendError(res, "No product found", "PRODUCT_EMPTY", 404);
  }

  // ownership check
  if (product?.owner.toString() !== req.id) {
    return SendError(res, "No access granted", "NO_ACCESS_GRANTED", 401)
  };

  try {
    const product = await Product.findByIdAndDelete(id);
    return sendSuccess(res, null, "Product Deleted Successfully", 200);
  } catch (error: unknown) {
    return SendError(res, error, "INTERNAL_SERVER_ERROR", 500);
  }
};
