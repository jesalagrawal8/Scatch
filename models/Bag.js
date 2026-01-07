const mongoose = require("mongoose");

const bagSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    category: {
      type: String,
      required: true,
      enum: ["Tote", "Backpack", "Messenger", "Duffel", "Shopping", "Custom"],
    },
    description: {
      type: String,
      required: true,
    },
    sizes: [
      {
        name: String, // Small, Medium, Large, Custom
        dimensions: String, // e.g., "12x15x4 inches"
        basePrice: Number,
      },
    ],
    availableColors: [
      {
        name: String,
        hexCode: String,
        inStock: {
          type: Boolean,
          default: true,
        },
      },
    ],
    material: {
      type: String,
      required: true,
    },
    features: [String],
    images: [String],
    minimumOrder: {
      type: Number,
      default: 50,
    },
    pricePerUnit: {
      type: Number,
      required: true,
    },
    bulkDiscounts: [
      {
        minQuantity: Number,
        discountPercentage: Number,
      },
    ],
    inStock: {
      type: Boolean,
      default: true,
    },
    leadTime: {
      type: String,
      default: "2-3 weeks",
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("Bag", bagSchema);
