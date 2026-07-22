const Order = require("../models/Order");

function generateOrderId() {
  return "ORD" + Date.now().toString().slice(-8) + Math.floor(Math.random() * 900 + 100);
}

// POST / - create order (checkout)
exports.createOrder = async (req, res) => {
  try {
    const { products, subtotal, tax, discount, total, address, paymentMethod } = req.body;
    if (!products || !products.length) {
      return res.status(400).json({ message: "Cannot place an order with no items" });
    }
    const order = await Order.create({
      orderId: generateOrderId(),
      user: req.user.id,
      products,
      subtotal,
      tax,
      discount,
      total,
      address,
      paymentMethod: paymentMethod || "COD",
      paymentStatus: paymentMethod === "COD" ? "pending" : "paid",
    });
    res.status(201).json(order);
  } catch (err) {
    res.status(400).json({ message: "Failed to create order", error: err.message });
  }
};

// GET / - current user's orders
exports.getMyOrders = async (req, res) => {
  const orders = await Order.find({ user: req.user.id }).sort({ createdAt: -1 });
  res.json(orders);
};

exports.getOrderById = async (req, res) => {
  const order = await Order.findOne({ _id: req.params.id, user: req.user.id });
  if (!order) return res.status(404).json({ message: "Order not found" });
  res.json(order);
};

// ---- Admin ----
exports.getAllOrders = async (req, res) => {
  const { page = 1, limit = 20, search = "" } = req.query;
  const filter = search ? { orderId: { $regex: search, $options: "i" } } : {};
  const pageNum = Math.max(1, parseInt(page));
  const limitNum = Math.max(1, parseInt(limit));

  const [items, total] = await Promise.all([
    Order.find(filter).sort({ createdAt: -1 }).skip((pageNum - 1) * limitNum).limit(limitNum),
    Order.countDocuments(filter),
  ]);
  res.json({ items, total, page: pageNum, pages: Math.ceil(total / limitNum) });
};

exports.updateOrderStatus = async (req, res) => {
  const { shippingStatus, paymentStatus } = req.body;
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ message: "Order not found" });
  if (shippingStatus) order.shippingStatus = shippingStatus;
  if (paymentStatus) order.paymentStatus = paymentStatus;
  await order.save();
  res.json(order);
};

exports.getOrderStats = async (req, res) => {
  const totalOrders = await Order.countDocuments();
  const revenueAgg = await Order.aggregate([
    { $match: { paymentStatus: "paid" } },
    { $group: { _id: null, revenue: { $sum: "$total" } } },
  ]);
  const recentOrders = await Order.find().sort({ createdAt: -1 }).limit(5);
  res.json({
    totalOrders,
    revenue: revenueAgg[0]?.revenue || 0,
    recentOrders,
  });
};
