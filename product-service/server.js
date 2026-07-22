const express = require("express");
const cors = require("cors");
const connectDB = require("./config/db");
const productRoutes = require("./routes/productRoutes");
const seedIfEmpty = require("./utils/seed");
const config = require("../credentials/config");

const app = express();
app.use(cors());
app.use(express.json());

(async () => {
  await connectDB();
  await seedIfEmpty();
})();

app.get("/health", (req, res) => res.json({ service: "product-service", status: "ok" }));
app.use("/", productRoutes);

app.use((req, res) => res.status(404).json({ message: "Route not found in product-service" }));

const PORT = config.PORTS.PRODUCT;
app.listen(PORT, () => console.log(`[product-service] running on port ${PORT}`));
