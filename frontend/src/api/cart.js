import client from "./client";
export const getCart = () => client.get("/cart").then((r) => r.data);
export const addToCart = (data) => client.post("/cart", data).then((r) => r.data);
export const updateCartItem = (productId, quantity) =>
  client.put(`/cart/${productId}`, { quantity }).then((r) => r.data);
export const removeFromCart = (productId) => client.delete(`/cart/${productId}`).then((r) => r.data);
export const clearCart = () => client.delete("/cart").then((r) => r.data);
