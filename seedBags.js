const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Bag = require("./models/Bag");

dotenv.config();

const sampleBags = [
  {
    name: "Premium Canvas Tote",
    category: "Tote",
    description:
      "Durable canvas tote bag perfect for retail, events, and promotional campaigns. Made from high-quality cotton canvas.",
    sizes: [
      { name: "Small", dimensions: "12x14x4 inches", basePrice: 5.5 },
      { name: "Medium", dimensions: "15x16x5 inches", basePrice: 7.0 },
      { name: "Large", dimensions: "18x18x6 inches", basePrice: 9.0 },
    ],
    availableColors: [
      { name: "Natural", hexCode: "#F5F5DC", inStock: true },
      { name: "Black", hexCode: "#000000", inStock: true },
      { name: "Navy", hexCode: "#000080", inStock: true },
      { name: "Red", hexCode: "#DC143C", inStock: true },
      { name: "Forest Green", hexCode: "#228B22", inStock: true },
    ],
    material: "Cotton Canvas",
    features: [
      "Heavy-duty handles",
      "Reinforced stitching",
      "Eco-friendly material",
      "Customizable printing area",
    ],
    images: ["/images/Premium Canvas Tote.jpg"],
    minimumOrder: 50,
    pricePerUnit: 7.0,
    bulkDiscounts: [
      { minQuantity: 100, discountPercentage: 5 },
      { minQuantity: 250, discountPercentage: 10 },
      { minQuantity: 500, discountPercentage: 15 },
      { minQuantity: 1000, discountPercentage: 20 },
    ],
    inStock: true,
    leadTime: "2-3 weeks",
  },
  {
    name: "Professional Backpack",
    category: "Backpack",
    description:
      "Stylish and functional backpack ideal for corporate gifts, schools, and events. Features multiple compartments and padded straps.",
    sizes: [
      { name: "Standard", dimensions: "17x12x6 inches", basePrice: 18.0 },
      { name: "Large", dimensions: "19x14x7 inches", basePrice: 22.0 },
    ],
    availableColors: [
      { name: "Black", hexCode: "#000000", inStock: true },
      { name: "Charcoal", hexCode: "#36454F", inStock: true },
      { name: "Navy", hexCode: "#000080", inStock: true },
      { name: "Gray", hexCode: "#808080", inStock: true },
    ],
    material: "Polyester with Water-Resistant Coating",
    features: [
      "Padded laptop compartment",
      "Multiple pockets",
      "Adjustable straps",
      "Water-resistant",
      "Durable zippers",
    ],
    images: ["/images/Professional Backpack.jpg"],
    minimumOrder: 50,
    pricePerUnit: 18.0,
    bulkDiscounts: [
      { minQuantity: 100, discountPercentage: 8 },
      { minQuantity: 250, discountPercentage: 12 },
      { minQuantity: 500, discountPercentage: 18 },
    ],
    inStock: true,
    leadTime: "3-4 weeks",
  },
  {
    name: "Executive Messenger Bag",
    category: "Messenger",
    description:
      "Professional messenger bag perfect for business professionals. Features premium materials and sophisticated design.",
    sizes: [
      { name: "Standard", dimensions: "16x12x4 inches", basePrice: 25.0 },
    ],
    availableColors: [
      { name: "Black", hexCode: "#000000", inStock: true },
      { name: "Brown", hexCode: "#8B4513", inStock: true },
      { name: "Navy", hexCode: "#000080", inStock: true },
    ],
    material: "Premium Synthetic Leather",
    features: [
      "Laptop sleeve",
      "Adjustable shoulder strap",
      "Multiple compartments",
      "Professional finish",
      "Magnetic closure",
    ],
    images: ["/images/Executive Messenger Bag.jpg"],
    minimumOrder: 50,
    pricePerUnit: 25.0,
    bulkDiscounts: [
      { minQuantity: 100, discountPercentage: 10 },
      { minQuantity: 250, discountPercentage: 15 },
      { minQuantity: 500, discountPercentage: 20 },
    ],
    inStock: true,
    leadTime: "3-4 weeks",
  },
  {
    name: "Sport Duffel Bag",
    category: "Duffel",
    description:
      "Spacious duffel bag ideal for gyms, sports teams, and travel. Built to handle heavy loads with reinforced construction.",
    sizes: [
      { name: "Medium", dimensions: "20x10x10 inches", basePrice: 15.0 },
      { name: "Large", dimensions: "24x12x12 inches", basePrice: 20.0 },
    ],
    availableColors: [
      { name: "Black", hexCode: "#000000", inStock: true },
      { name: "Red", hexCode: "#DC143C", inStock: true },
      { name: "Royal Blue", hexCode: "#4169E1", inStock: true },
      { name: "Green", hexCode: "#228B22", inStock: true },
    ],
    material: "Heavy-Duty Nylon",
    features: [
      "Detachable shoulder strap",
      "Side shoe compartment",
      "Multiple pockets",
      "Reinforced handles",
      "Water-resistant",
    ],
    images: ["/images/Sport Duffel Bag.jfif"],
    minimumOrder: 50,
    pricePerUnit: 15.0,
    bulkDiscounts: [
      { minQuantity: 100, discountPercentage: 7 },
      { minQuantity: 250, discountPercentage: 12 },
      { minQuantity: 500, discountPercentage: 17 },
    ],
    inStock: true,
    leadTime: "2-3 weeks",
  },
  {
    name: "Eco-Friendly Shopping Bag",
    category: "Shopping",
    description:
      "Sustainable shopping bag made from recycled materials. Perfect for grocery stores, retail shops, and eco-conscious brands.",
    sizes: [{ name: "Standard", dimensions: "14x15x6 inches", basePrice: 4.5 }],
    availableColors: [
      { name: "Natural", hexCode: "#F5F5DC", inStock: true },
      { name: "Sage Green", hexCode: "#9DC183", inStock: true },
      { name: "Sky Blue", hexCode: "#87CEEB", inStock: true },
      { name: "Earth Brown", hexCode: "#8B7355", inStock: true },
    ],
    material: "100% Recycled Polyester",
    features: [
      "Eco-friendly",
      "Washable",
      "Foldable",
      "Strong handles",
      "Large capacity",
    ],
    images: ["/images/Eco-Friendly Shopping Bag.jfif"],
    minimumOrder: 100,
    pricePerUnit: 4.5,
    bulkDiscounts: [
      { minQuantity: 250, discountPercentage: 8 },
      { minQuantity: 500, discountPercentage: 12 },
      { minQuantity: 1000, discountPercentage: 18 },
    ],
    inStock: true,
    leadTime: "2 weeks",
  },
  {
    name: "Custom Drawstring Bag",
    category: "Custom",
    description:
      "Versatile drawstring bag perfect for events, promotions, and giveaways. Fully customizable with your logo and design.",
    sizes: [
      { name: "Small", dimensions: "12x15 inches", basePrice: 3.5 },
      { name: "Large", dimensions: "14x18 inches", basePrice: 4.5 },
    ],
    availableColors: [
      { name: "White", hexCode: "#FFFFFF", inStock: true },
      { name: "Black", hexCode: "#000000", inStock: true },
      { name: "Red", hexCode: "#DC143C", inStock: true },
      { name: "Blue", hexCode: "#0000FF", inStock: true },
      { name: "Yellow", hexCode: "#FFFF00", inStock: true },
      { name: "Green", hexCode: "#008000", inStock: true },
    ],
    material: "Lightweight Polyester",
    features: [
      "Drawstring closure",
      "Lightweight",
      "Easy to carry",
      "Full-color printing available",
      "Budget-friendly",
    ],
    images: ["/images/Custom Drawstring Bag.jpg"],
    minimumOrder: 100,
    pricePerUnit: 3.5,
    bulkDiscounts: [
      { minQuantity: 250, discountPercentage: 10 },
      { minQuantity: 500, discountPercentage: 15 },
      { minQuantity: 1000, discountPercentage: 22 },
    ],
    inStock: true,
    leadTime: "2 weeks",
  },
];

const seedDatabase = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log("📦 Connected to MongoDB");

    // Clear existing bags
    await Bag.deleteMany({});
    console.log("🗑️  Cleared existing bags");

    // Insert sample bags
    await Bag.insertMany(sampleBags);
    console.log("✅ Successfully seeded", sampleBags.length, "bags");

    mongoose.connection.close();
    console.log("👋 Database connection closed");
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
};

seedDatabase();
