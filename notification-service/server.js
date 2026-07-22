const express = require("express");
const cors = require("cors");
const notificationRoutes = require("./routes/notificationRoutes");
const config = require("../credentials/config");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/health", (req, res) => res.json({ service: "notification-service", status: "ok" }));
app.use("/", notificationRoutes);
app.use((req, res) => res.status(404).json({ message: "Route not found in notification-service" }));

const PORT = config.PORTS.NOTIFICATION;
app.listen(PORT, () => console.log(`[notification-service] running on port ${PORT}`));
