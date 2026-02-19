import apiClient from "./client";

// tyes

export interface Product {
  _id: string;
  name: string;
  description: string;
  owner: {
    // cuz we populate the owner
    _id: string;
    name: string;
    email: string;
    username: string;
  };
  publishedDAte?: string;
  createdAt: string;
  editedAt?: string;
}

export interface CreateProductData {
  name: string;
  description?: string;
  publishDate?: string;
}

export interface updateProductData {
  name?: string;
  description?: string;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data?: T;
}

export const getProducts = async (): Promise<ApiResponse<Product[]>> => {
  const response = await apiClient.get<ApiResponse<Product[]>>(
    "/product/get-products",
  );
  return response.data;
};

export const getMyProduct = async (): Promise<ApiResponse<Product[]>> => {
  const response = await apiClient.get<ApiResponse<Product[]>>(
    "/product/get-my-product",
  );
  return response.data;
};

//create new product
export const createProduct = async (
  data: CreateProductData,
): Promise<ApiResponse<Product>> => {
  const response = await apiClient.post<ApiResponse<Product>>(
    "/product/add-product",
    data,
  );
  return response.data;
};

//update product
export const updateProduct = async (
  id: string,
  data: updateProductData,
): Promise<ApiResponse<Product>> => {
  const response = await apiClient.patch<ApiResponse<Product>>(
    `product/update-product/${id}`,
    data,
  );
  return response.data;
};

// delete product
export const deleteProduct = async (
  id: string,
): Promise<ApiResponse<Product>> => {
  const response = await apiClient<ApiResponse<Product>>(
    `product/delete-product/${id}`,
  );
  return response.data;
};

export default {
  getProducts,
  getMyProduct,
  createProduct,
  updateProduct,
  deleteProduct,
};
