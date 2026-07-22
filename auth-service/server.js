const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const config = require("../credentials/config");

const app = express();
app.use(cors());
app.use(express.json());

connectDB();

app.get("/health", (req, res) => res.json({ service: "auth-service", status: "ok" }));
app.use("/", authRoutes);

app.use((req, res) => res.status(404).json({ message: "Route not found in auth-service" }));

const PORT = config.PORTS.AUTH;
app.listen(PORT, () => console.log(`[auth-service] running on port ${PORT}`));
