const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const orderRoutes = require("./routes/orderRoutes");
const config = require("../credentials/config");

const app = express();
app.use(cors());
app.use(express.json());
connectDB();

app.get("/health", (req, res) => res.json({ service: "order-service", status: "ok" }));
app.use("/", orderRoutes);
app.use((req, res) => res.status(404).json({ message: "Route not found in order-service" }));

const PORT = config.PORTS.ORDER;
app.listen(PORT, () => console.log(`[order-service] running on port ${PORT}`));
