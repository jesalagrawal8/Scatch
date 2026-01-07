const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const Customer = require("../models/Customer");
const Order = require("../models/Order");
const auth = require("../middleware/auth");

// Register new customer
router.post("/register", async (req, res) => {
  try {
    const { name, email, phone, company, address, password } = req.body;

    // Check if customer already exists
    let customer = await Customer.findOne({ email });

    if (customer) {
      return res
        .status(400)
        .json({ message: "Customer already exists with this email" });
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create new customer
    customer = new Customer({
      name,
      email,
      phone,
      company,
      address,
      password: hashedPassword,
    });

    await customer.save();

    // Create JWT token
    const token = jwt.sign({ id: customer._id }, process.env.JWT_SECRET, {
      expiresIn: "30d",
    });

    res.status(201).json({
      token,
      customer: {
        id: customer._id,
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        company: customer.company,
        isExistingCustomer: customer.isExistingCustomer,
      },
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Login customer
router.post("/login", async (req, res) => {
  try {
    console.log("🔐 Login attempt:", req.body.email);
    const { email, password } = req.body;

    // Check if customer exists
    const customer = await Customer.findOne({ email });

    if (!customer) {
      console.log("❌ Customer not found:", email);
      return res.status(400).json({ message: "Invalid credentials" });
    }

    console.log("✅ Customer found:", customer.email);

    // Check password
    const isMatch = await bcrypt.compare(password, customer.password);

    if (!isMatch) {
      console.log("❌ Password mismatch for:", email);
      return res.status(400).json({ message: "Invalid credentials" });
    }

    console.log("✅ Password verified for:", email);

    // Update existing customer flag
    if (customer.totalOrders > 0) {
      customer.isExistingCustomer = true;
      await customer.save();
    }

    // Create JWT token
    const token = jwt.sign({ id: customer._id }, process.env.JWT_SECRET, {
      expiresIn: "30d",
    });

    console.log("✅ Login successful, token generated for:", email);

    res.json({
      token,
      customer: {
        id: customer._id,
        name: customer.name,
        email: customer.email,
        phone: customer.phone,
        company: customer.company,
        isExistingCustomer: customer.isExistingCustomer,
        totalOrders: customer.totalOrders,
        totalSpent: customer.totalSpent,
      },
    });
  } catch (error) {
    console.error("❌ Login error:", error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Get customer profile
router.get("/profile", auth, async (req, res) => {
  try {
    const customer = await Customer.findById(req.customerId).select(
      "-password"
    );

    if (!customer) {
      return res.status(404).json({ message: "Customer not found" });
    }

    res.json(customer);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Get customer order history
router.get("/orders", auth, async (req, res) => {
  try {
    const orders = await Order.find({ customer: req.customerId })
      .populate("items.bag")
      .sort({ createdAt: -1 });

    res.json(orders);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Update customer profile
router.put("/profile", auth, async (req, res) => {
  try {
    const { name, phone, company, address } = req.body;

    const customer = await Customer.findById(req.customerId);

    if (!customer) {
      return res.status(404).json({ message: "Customer not found" });
    }

    if (name) customer.name = name;
    if (phone) customer.phone = phone;
    if (company) customer.company = company;
    if (address) customer.address = address;

    await customer.save();

    res.json(customer);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
