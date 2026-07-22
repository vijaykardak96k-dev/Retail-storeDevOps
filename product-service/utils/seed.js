const Product = require("../models/Product");
const Category = require("../models/Category");
const { categories, generateProducts } = require("../../shared/seedData");

async function seedIfEmpty() {
  const count = await Product.countDocuments();
  if (count > 0) {
    console.log(`[product-service] Products already exist (${count}) - skipping seed`);
    return;
  }

  console.log("[product-service] No products found - seeding sample data...");

  // Seed categories
  const catDocs = categories.map((name) => ({
    name,
    slug: name.toLowerCase().replace(/[^a-z0-9]+/g, "-"),
  }));
  await Category.insertMany(catDocs, { ordered: false }).catch(() => {});

  // Seed products
  const products = generateProducts();
  await Product.insertMany(products);

  console.log(`[product-service] Seeded ${products.length} products across ${categories.length} categories`);
}

module.exports = seedIfEmpty;
