import { Request, Response } from "express";
import { Product } from "../models/Products";
import { ROLES } from "../utils/roles";

export interface IResponse {
  success: boolean;
  message: string;
  data?: any;
}

export const getProducts = async (req: Request, res: Response) => {
  if (!req.role) {
    return res.status(401).json({
      success: false,
      message: "No access granted: role not found",
      data: req.role,
    } as IResponse);
  }

  try {
    const products = await Product.find();
    if (products.length === 0) {
      return res
        .status(404)
        .json({ success: false, message: "No products found" } as IResponse);
    }
    res.status(200).json({
      success: true,
      message: "products found!",
      data: products,
    } as IResponse);
  } catch (error) {
    return res
      .status(500)
      .json({ success: false, message: "Internal server error" } as IResponse);
  }
};

export const getMyProducts = async (req: Request, res: Response) => {
  try {
    const filter = req.id ? { owner: req.id } : {}
    const products = await Product.find(filter).populate("owner", "name email username");
    res.status(200).json({
      success: true,
      message: "products found!",
      data: products,
    } as IResponse);

  } catch (error) {
    return res.status(500).json({ success: false, message: "Internal  server error" } as IResponse)
  }
}

export const addProduct = async (req: Request, res: Response) => {
  if (!req.role || !req.id) {
    return res.status(401).json({
      success: false,
      message: "No access granted: role not found",
      data: req.role,
    } as IResponse);
  }
  // if (req.role !== ROLES.creator && req.role !== ROLES.admin) {
  //   console.log("hello")
  //   return res.status(401).json({ success: false, message: "No access granted!: you are not creator or admin", data: req.role } as IResponse);
  // }

  if (![ROLES.creator, ROLES.admin].includes(req.role as string)) {
    return res.status(401).json({
      success: false,
      message: "No access granted!: you are not creator or admin",
      data: req.role,
    } as IResponse);
  }

  if (!req.body) {
    return res.status(400).json({
      success: false,
      message:
        "Request body is missing or not parsed. Please send product data in the request body.",
    } as IResponse);
  }
  const { name, publishedDate, description } = req.body;

  try {
    const product = await Product.create({
      name,
      owner: req.id,
      description,
      publishedDate,
    });
    return res.status(201).json({
      success: true,
      message: "Product added",
      data: product,
    } as IResponse);
  } catch (error: any) {
    return res
      .status(500)
      .json({ success: false, message: error.message } as IResponse);
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  if (![ROLES.admin, ROLES.creator].includes(req.role as string)) {
    return res.status(401).json({
      success: false,
      message: "No access granted!: you are not creator or admin",
      data: req.role,
    } as IResponse);
  }

  const { id } = req.params;
  const product = await Product.findById(id);

  if (!product) {
    return res.status(404).json({
      success: false,
      message: "No product found!",
      data: null,
    } as IResponse);
  }

  if (product.owner.toString() !== req.id) {
    return res.status(401).json({
      success: false,
      message: "No access granted!: you are not creator or admin",
      data: req.role,
    } as IResponse);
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
      return res
        .status(404)
        .json({ success: false, message: "No book found!" } as IResponse);
    }

    return res.status(201).json({
      success: true,
      message: "Update Success",
      data: product,
    } as IResponse);
  } catch (error: any) {
    return res
      .status(500)
      .json({ success: false, message: error.message } as IResponse);
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  const { id } = req.params;
  if (!id) {
    return res
      .status(400)
      .json({ success: false, message: "Missing id params!" } as IResponse);
  }

  try {
    const product = await Product.findByIdAndDelete(id);
    if (!product) {
      return res
        .status(404)
        .json({ success: false, message: "No book founs" } as IResponse);
    }

    return res.status(201).json({
      success: true,
      message: "Book deleted successfully",
    } as IResponse);
  } catch (error: any) {
    return res
      .status(500)
      .json({ success: false, message: error.message } as IResponse);
  }
};
