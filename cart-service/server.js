const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const cartRoutes = require("./routes/cartRoutes");
const config = require("../credentials/config");

const app = express();
app.use(cors());
app.use(express.json());
connectDB();

app.get("/health", (req, res) => res.json({ service: "cart-service", status: "ok" }));
app.use("/", cartRoutes);
app.use((req, res) => res.status(404).json({ message: "Route not found in cart-service" }));

const PORT = config.PORTS.CART;
app.listen(PORT, () => console.log(`[cart-service] running on port ${PORT}`));
