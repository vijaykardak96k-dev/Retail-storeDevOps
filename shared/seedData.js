/**
 * shared/seedData.js
 * ---------------------------------------------------------------------
 * Generates realistic-looking sample data (products, categories, users)
 * used to seed MongoDB on first run.
 *
 * This is DATA ONLY (no business logic, no Express app), so requiring it
 * from multiple services does not violate the "no code coupling" rule -
 * it is the equivalent of a shared fixtures/JSON file.
 *
 * Images come from picsum.photos, a free public image CDN that generates
 * stable photographic images from a seed string - no downloads required,
 * images resolve automatically in the browser.
 * ---------------------------------------------------------------------
 */

const categories = [
  "Electronics",
  "Fashion",
  "Grocery",
  "Beauty",
  "Home & Kitchen",
  "Sports",
  "Books",
  "Toys",
  "Furniture",
  "Accessories",
];

// Realistic brand/product catalog per category: [productName, brand, basePrice]
const catalog = {
  Electronics: [
    ["iPhone 15", "Apple", 79999],
    ["iPhone 14", "Apple", 65999],
    ["Samsung Galaxy S24", "Samsung", 74999],
    ["Samsung Galaxy A55", "Samsung", 34999],
    ["Sony WH-1000XM5 Headphones", "Sony", 29990],
    ["Logitech MX Master 3S Mouse", "Logitech", 8995],
    ["HP Pavilion 15 Laptop", "HP", 62990],
    ["Dell 27-inch Monitor", "Dell", 21999],
    ["Apple Watch Series 9", "Apple", 41900],
    ["boAt Airdopes 141", "boAt", 1299],
    ["JBL Flip 6 Speaker", "JBL", 11999],
    ["Amazon Echo Dot (5th Gen)", "Amazon", 4499],
    ["Canon EOS R50 Camera", "Canon", 74990],
    ["Mi Power Bank 20000mAh", "Xiaomi", 1899],
    ["Lenovo IdeaPad Slim 3", "Lenovo", 47990],
  ],
  Fashion: [
    ["Levi's 511 Slim Jeans", "Levi's", 2999],
    ["Adidas Essentials T-Shirt", "Adidas", 1299],
    ["Nike Air Max Sneakers", "Nike", 7495],
    ["Puma Hooded Sweatshirt", "Puma", 2199],
    ["H&M Cotton Casual Shirt", "H&M", 1499],
    ["Zara Slim Fit Blazer", "Zara", 5999],
    ["Ray-Ban Aviator Sunglasses", "Ray-Ban", 8990],
    ["Woodland Leather Boots", "Woodland", 4495],
    ["Allen Solly Formal Trousers", "Allen Solly", 2299],
    ["Fabindia Cotton Kurta", "Fabindia", 1799],
  ],
  Grocery: [
    ["Tata Sampann Toor Dal 1kg", "Tata", 189],
    ["Fortune Sunflower Oil 1L", "Fortune", 149],
    ["Aashirvaad Atta 5kg", "Aashirvaad", 279],
    ["Nescafe Classic Coffee 100g", "Nescafe", 259],
    ["Amul Butter 500g", "Amul", 265],
    ["Britannia Good Day Biscuits", "Britannia", 30],
    ["Tata Salt 1kg", "Tata", 25],
    ["Kellogg's Corn Flakes 500g", "Kellogg's", 199],
    ["Red Label Tea 500g", "Brooke Bond", 210],
    ["Maggi Noodles (Pack of 12)", "Maggi", 168],
  ],
  Beauty: [
    ["Lakme Absolute Matte Lipstick", "Lakme", 599],
    ["Nivea Soft Light Moisturizer", "Nivea", 249],
    ["Maybelline Fit Me Foundation", "Maybelline", 549],
    ["The Body Shop Tea Tree Oil", "The Body Shop", 895],
    ["L'Oreal Paris Shampoo 650ml", "L'Oreal", 499],
    ["Mamaearth Vitamin C Face Wash", "Mamaearth", 299],
    ["Dove Body Wash 500ml", "Dove", 349],
    ["Gillette Mach3 Razor", "Gillette", 249],
    ["Himalaya Neem Face Wash", "Himalaya", 145],
    ["Wow Skin Science Onion Shampoo", "Wow", 359],
  ],
  "Home & Kitchen": [
    ["Prestige Non-Stick Cookware Set", "Prestige", 2499],
    ["Milton Thermosteel Flask 1L", "Milton", 899],
    ["Philips Air Fryer HD9200", "Philips", 7995],
    ["Bajaj Mixer Grinder 750W", "Bajaj", 3299],
    ["Cello Dinnerware Set 18pc", "Cello", 1799],
    ["Havells Room Heater", "Havells", 2199],
    ["Borosil Glass Storage Set", "Borosil", 1299],
    ["Pigeon Induction Cooktop", "Pigeon", 2099],
    ["Amazon Basics Bedsheet Set", "AmazonBasics", 1099],
    ["Butterfly Wet Grinder", "Butterfly", 5499],
  ],
  Sports: [
    ["Yonex Badminton Racquet", "Yonex", 2499],
    ["Nivia Football Size 5", "Nivia", 899],
    ["Boldfit Yoga Mat", "Boldfit", 799],
    ["Cosco Cricket Kit", "Cosco", 3499],
    ["Decathlon Dumbbell Set 10kg", "Decathlon", 1899],
    ["Nike Dri-FIT Sports Cap", "Nike", 899],
    ["Puma Running Shoes", "Puma", 3999],
    ["SG Cricket Bat", "SG", 2999],
    ["Strauss Skipping Rope", "Strauss", 349],
    ["Adidas Gym Duffel Bag", "Adidas", 1999],
  ],
  Books: [
    ["Atomic Habits", "James Clear", 499],
    ["The Alchemist", "Paulo Coelho", 299],
    ["Rich Dad Poor Dad", "Robert Kiyosaki", 399],
    ["Sapiens", "Yuval Noah Harari", 549],
    ["Ikigai", "Hector Garcia", 349],
    ["Think and Grow Rich", "Napoleon Hill", 250],
    ["Wings of Fire", "A.P.J. Abdul Kalam", 275],
    ["The Psychology of Money", "Morgan Housel", 399],
    ["Deep Work", "Cal Newport", 450],
    ["Zero to One", "Peter Thiel", 399],
  ],
  Toys: [
    ["LEGO Classic Creative Bricks", "LEGO", 2499],
    ["Hot Wheels 5-Car Pack", "Hot Wheels", 799],
    ["Barbie Dreamhouse Doll", "Barbie", 3499],
    ["Funskool Monopoly Board Game", "Funskool", 999],
    ["Nerf Elite Blaster", "Nerf", 1499],
    ["Fisher-Price Baby Rattle Set", "Fisher-Price", 599],
    ["Rubik's Cube 3x3", "Rubik's", 349],
    ["Play-Doh Fun Factory Set", "Play-Doh", 699],
    ["Chess Set Wooden Foldable", "Generic", 599],
    ["Remote Control Racing Car", "Generic", 1299],
  ],
  Furniture: [
    ["Nilkamal Plastic Chair", "Nilkamal", 1299],
    ["Urban Ladder Study Table", "Urban Ladder", 6999],
    ["Godrej Interio Wardrobe", "Godrej Interio", 12999],
    ["Ikea Malm Bed Frame", "IKEA", 15999],
    ["Durian 3-Seater Sofa", "Durian", 27999],
    ["Nilkamal Bookshelf", "Nilkamal", 3499],
    ["Wakefit Mattress Queen", "Wakefit", 9999],
    ["Pepperfry Coffee Table", "Pepperfry", 4999],
    ["Spacewood Shoe Rack", "Spacewood", 2299],
    ["Green Soul Office Chair", "Green Soul", 7999],
  ],
  Accessories: [
    ["Fossil Leather Wallet", "Fossil", 2499],
    ["Titan Analog Watch", "Titan", 3999],
    ["Fastrack Sunglasses", "Fastrack", 1299],
    ["American Tourister Backpack", "American Tourister", 2199],
    ["Skybags Laptop Bag", "Skybags", 1899],
    ["Casio Digital Watch", "Casio", 1595],
    ["Da Milano Handbag", "Da Milano", 4999],
    ["Titan Fastrack Belt", "Fastrack", 899],
    ["Van Heusen Tie Set", "Van Heusen", 799],
    ["Wildcraft Travel Duffel", "Wildcraft", 2299],
  ],
};

function seedString(name) {
  return encodeURIComponent(name.toLowerCase().replace(/\s+/g, "-"));
}

function generateProducts() {
  const products = [];
  let counter = 1;

  categories.forEach((category) => {
    const items = catalog[category];
    items.forEach(([name, brand, basePrice]) => {
      const discount = [0, 5, 10, 15, 20, 25, 30][counter % 7];
      const rating = Math.round((3.5 + ((counter * 7) % 15) / 10) * 10) / 10; // 3.5 - 5.0
      const numReviews = 10 + ((counter * 37) % 490);
      const stock = 5 + ((counter * 13) % 200);

      products.push({
        sku: `SKU${String(counter).padStart(4, "0")}`,
        name,
        brand,
        category,
        description: `${name} by ${brand} - a top-rated ${category.toLowerCase()} product loved by thousands of customers. High quality, great value, and fast delivery.`,
        price: basePrice,
        discountPercentage: discount,
        image: `https://picsum.photos/seed/${seedString(name)}/500/500`,
        images: [
          `https://picsum.photos/seed/${seedString(name)}-1/500/500`,
          `https://picsum.photos/seed/${seedString(name)}-2/500/500`,
        ],
        stock,
        ratings: rating,
        numReviews,
        reviews: [],
      });
      counter++;
    });
  });

  return products;
}

function generateUsers() {
  const users = [];
  const names = [
    "Aarav Sharma", "Diya Patel", "Vihaan Reddy", "Ananya Gupta", "Arjun Nair",
    "Ishita Singh", "Kabir Mehta", "Saanvi Rao", "Vivaan Joshi", "Myra Kapoor",
  ];
  names.forEach((name, i) => {
    const email = name.toLowerCase().replace(/\s+/g, ".") + "@example.com";
    users.push({
      name,
      email,
      phone: `98${String(10000000 + i * 1234).slice(0, 8)}`,
      role: "customer",
    });
  });
  return users;
}

module.exports = { categories, generateProducts, generateUsers };
