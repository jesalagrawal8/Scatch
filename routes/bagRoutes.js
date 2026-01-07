const express = require("express");
const router = express.Router();
const Bag = require("../models/Bag");

// Get all bags (with filters)
router.get("/", async (req, res) => {
  try {
    const { category, inStock, minPrice, maxPrice } = req.query;

    let filter = { isActive: true };

    if (category) {
      filter.category = category;
    }

    if (inStock === "true") {
      filter.inStock = true;
    }

    if (minPrice || maxPrice) {
      filter.pricePerUnit = {};
      if (minPrice) filter.pricePerUnit.$gte = Number(minPrice);
      if (maxPrice) filter.pricePerUnit.$lte = Number(maxPrice);
    }

    const bags = await Bag.find(filter).sort({ createdAt: -1 });
    res.json(bags);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Get single bag by ID
router.get("/:id", async (req, res) => {
  try {
    const bag = await Bag.findById(req.params.id);

    if (!bag) {
      return res.status(404).json({ message: "Bag not found" });
    }

    res.json(bag);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Create new bag (admin only - you can add admin auth later)
router.post("/", async (req, res) => {
  try {
    const bag = new Bag(req.body);
    await bag.save();
    res.status(201).json(bag);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Update bag
router.put("/:id", async (req, res) => {
  try {
    const bag = await Bag.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!bag) {
      return res.status(404).json({ message: "Bag not found" });
    }

    res.json(bag);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Get bag categories
router.get("/meta/categories", async (req, res) => {
  try {
    const categories = await Bag.distinct("category");
    res.json(categories);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
