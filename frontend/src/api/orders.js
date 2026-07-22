import client from "./client";
export const createOrder = (data) => client.post("/orders", data).then((r) => r.data);
export const getMyOrders = () => client.get("/orders").then((r) => r.data);
export const getOrder = (id) => client.get(`/orders/${id}`).then((r) => r.data);
export const getAllOrders = (params) => client.get("/orders/all", { params }).then((r) => r.data);
export const getOrderStats = () => client.get("/orders/stats").then((r) => r.data);
export const updateOrderStatus = (id, data) => client.put(`/orders/${id}/status`, data).then((r) => r.data);
