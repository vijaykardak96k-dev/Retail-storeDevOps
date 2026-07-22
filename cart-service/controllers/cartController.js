const Cart = require("../models/Cart");

async function getOrCreateCart(userId) {
  let cart = await Cart.findOne({ user: userId });
  if (!cart) cart = await Cart.create({ user: userId, items: [] });
  return cart;
}

function computeTotal(cart) {
  const subtotal = cart.items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const tax = Math.round(subtotal * 0.18 * 100) / 100; // 18% GST style tax
  const discount = subtotal > 5000 ? Math.round(subtotal * 0.05) : 0; // simple bulk discount
  const total = Math.round((subtotal + tax - discount) * 100) / 100;
  return { subtotal, tax, discount, total };
}

exports.getCart = async (req, res) => {
  try {
    const cart = await getOrCreateCart(req.user.id);
    res.json({ ...cart.toObject(), ...computeTotal(cart) });
  } catch (err) {
    res.status(500).json({ message: "Failed to fetch cart", error: err.message });
  }
};

exports.addToCart = async (req, res) => {
  try {
    const { productId, name, image, price, quantity = 1 } = req.body;
    const cart = await getOrCreateCart(req.user.id);

    const existing = cart.items.find((i) => i.product.toString() === productId);
    if (existing) {
      existing.quantity += Number(quantity);
    } else {
      cart.items.push({ product: productId, name, image, price, quantity });
    }
    await cart.save();
    res.status(201).json({ ...cart.toObject(), ...computeTotal(cart) });
  } catch (err) {
    res.status(400).json({ message: "Failed to add to cart", error: err.message });
  }
};

exports.updateCartItem = async (req, res) => {
  try {
    const { quantity } = req.body;
    const cart = await getOrCreateCart(req.user.id);
    const item = cart.items.find((i) => i.product.toString() === req.params.productId);
    if (!item) return res.status(404).json({ message: "Item not found in cart" });
    item.quantity = Math.max(1, Number(quantity));
    await cart.save();
    res.json({ ...cart.toObject(), ...computeTotal(cart) });
  } catch (err) {
    res.status(400).json({ message: "Failed to update cart item", error: err.message });
  }
};

exports.removeFromCart = async (req, res) => {
  try {
    const cart = await getOrCreateCart(req.user.id);
    cart.items = cart.items.filter((i) => i.product.toString() !== req.params.productId);
    await cart.save();
    res.json({ ...cart.toObject(), ...computeTotal(cart) });
  } catch (err) {
    res.status(500).json({ message: "Failed to remove item", error: err.message });
  }
};

exports.clearCart = async (req, res) => {
  try {
    const cart = await getOrCreateCart(req.user.id);
    cart.items = [];
    await cart.save();
    res.json(cart);
  } catch (err) {
    res.status(500).json({ message: "Failed to clear cart", error: err.message });
  }
};
