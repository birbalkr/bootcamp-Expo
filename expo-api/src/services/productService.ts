
import type { Product, ProductResponse } from "../types/product";
import api from "./api";

export const getProducts = async () => {
  const response = await api.get<ProductResponse>("/products");
  return response.data;
};

export const getSingleProduct = async (id: number) => {
  const response = await api.get<Product>(`/products/${id}`);
  return response.data;
};

export const searchProducts = async (query: string) => {
  const response = await api.get<ProductResponse>("/products/search", {
    params: { q: query },
  });

  return response.data;
};

export const getProductsByCategory = async (category: string) => {
  const response = await api.get<ProductResponse>(
    `/products/category/${category}`
  );

  return response.data;
};

export const addProduct = async (data: Partial<Product>) => {
  const response = await api.post("/products/add", data);
  return response.data;
};

export const updateProduct = async (id: number, data: Partial<Product>) => {
  const response = await api.put(`/products/${id}`, data);
  return response.data;
};

export const patchProduct = async (id: number, data: Partial<Product>) => {
  const response = await api.patch(`/products/${id}`, data);
  return response.data;
};

export const deleteProduct = async (id: number) => {
  const response = await api.delete(`/products/${id}`);
  return response.data;
};
