import { createContext, useContext, useEffect, useState, useCallback } from "react";
import * as cartApi from "../api/cart";
import { useAuth } from "./AuthContext";
import toast from "react-hot-toast";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const { user } = useAuth();
  const [cart, setCart] = useState({ items: [], subtotal: 0, tax: 0, discount: 0, total: 0 });
  const [loading, setLoading] = useState(false);

  const refreshCart = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    try {
      const data = await cartApi.getCart();
      setCart(data);
    } catch (e) {
      // ignore
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    if (user) refreshCart();
    else setCart({ items: [], subtotal: 0, tax: 0, discount: 0, total: 0 });
  }, [user, refreshCart]);

  const addItem = async (product, quantity = 1) => {
    if (!user) {
      toast.error("Please log in to add items to your cart");
      return;
    }
    const data = await cartApi.addToCart({
      productId: product._id,
      name: product.name,
      image: product.image,
      price: product.price * (1 - (product.discountPercentage || 0) / 100),
      quantity,
    });
    setCart(data);
    toast.success(`${product.name} added to cart`);
  };

  const updateItem = async (productId, quantity) => {
    const data = await cartApi.updateCartItem(productId, quantity);
    setCart(data);
  };

  const removeItem = async (productId) => {
    const data = await cartApi.removeFromCart(productId);
    setCart(data);
    toast.success("Item removed from cart");
  };

  const clear = async () => {
    await cartApi.clearCart();
    setCart({ items: [], subtotal: 0, tax: 0, discount: 0, total: 0 });
  };

  return (
    <CartContext.Provider value={{ cart, loading, addItem, updateItem, removeItem, clear, refreshCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
