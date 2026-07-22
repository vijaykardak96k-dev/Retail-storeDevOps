const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const userRoutes = require("./routes/userRoutes");
const config = require("../credentials/config");

const app = express();
app.use(cors());
app.use(express.json());
connectDB();

app.get("/health", (req, res) => res.json({ service: "user-service", status: "ok" }));
app.use("/", userRoutes);
app.use((req, res) => res.status(404).json({ message: "Route not found in user-service" }));

const PORT = config.PORTS.USER;
app.listen(PORT, () => console.log(`[user-service] running on port ${PORT}`));
