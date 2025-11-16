
import axios from "axios";

const API_URL = "http://localhost:5000/api";

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use((config) => {
  const user = localStorage.getItem("user");
  if (user) {
    const token = JSON.parse(user).token;
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Product API
export const getProducts = (page: number = 1, limit: number = 10) => api.get(`/products?page=${page}&limit=${limit}`);
export const createProduct = (productData: any) => api.post("/products", productData);
export const updateProduct = (id: string, productData: any) => api.put(`/products/${id}`, productData);
export const deleteProduct = (id: string) => api.delete(`/products/${id}`);

// Order API
export const getOrders = () => api.get("/orders");
export const createOrder = (orderData: any) => api.post("/orders", orderData);
export const updateOrder = (id: string, orderData: any) => api.put(`/orders/${id}`, orderData);
export const deleteOrder = (id: string) => api.delete(`/orders/${id}`);
