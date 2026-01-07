const express = require("express");
const router = express.Router();
const PDFDocument = require("pdfkit");
const fs = require("fs");
const path = require("path");
const Invoice = require("../models/Invoice");
const Order = require("../models/Order");
const Customer = require("../models/Customer");
const auth = require("../middleware/auth");

// Ensure invoices directory exists
const invoicesDir = path.join(__dirname, "../invoices");
if (!fs.existsSync(invoicesDir)) {
  fs.mkdirSync(invoicesDir, { recursive: true });
}

// Generate invoice for an order
router.post("/generate/:orderId", auth, async (req, res) => {
  try {
    console.log("📄 Generating invoice for order:", req.params.orderId);
    console.log("Customer ID:", req.customerId);

    const order = await Order.findOne({
      _id: req.params.orderId,
      customer: req.customerId,
    })
      .populate("customer")
      .populate("items.bag");

    if (!order) {
      console.log("❌ Order not found");
      return res.status(404).json({ message: "Order not found" });
    }

    console.log("✅ Order found:", order.orderNumber);

    // Check if invoice already exists
    let invoice = await Invoice.findOne({ order: order._id });

    if (!invoice) {
      // Create invoice items
      const items = order.items.map((item) => ({
        description: `${item.bagName} - ${item.size?.name || "Standard"} - ${
          item.color?.name || "Default"
        }`,
        quantity: item.quantity,
        pricePerUnit: item.pricePerUnit,
        amount: item.subtotal,
      }));

      // Create new invoice
      invoice = new Invoice({
        order: order._id,
        customer: order.customer._id,
        dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
        items,
        subtotal: order.totalAmount,
        tax: order.tax,
        discount: order.discount,
        shippingCost: order.shippingCost,
        total: order.grandTotal,
      });

      await invoice.save();
    }

    // Generate PDF
    const pdfFileName = `invoice-${invoice.invoiceNumber}.pdf`;
    const pdfPath = path.join(invoicesDir, pdfFileName);

    const doc = new PDFDocument({ margin: 50 });
    const stream = fs.createWriteStream(pdfPath);

    doc.pipe(stream);

    // Header
    doc.fontSize(26).text("BagCraft Manufacturing", { align: "center" });
    doc.fontSize(10).text("Premium Bag Solutions", { align: "center" });
    doc.moveDown();
    doc.fontSize(20).text("INVOICE", { align: "center" });
    doc.moveDown();

    // Invoice details
    doc.fontSize(10);
    doc.text(`Invoice Number: ${invoice.invoiceNumber}`, 50, 150);
    doc.text(`Order Number: ${order.orderNumber}`);
    doc.text(`Invoice Date: ${invoice.invoiceDate.toLocaleDateString()}`);
    doc.text(`Due Date: ${invoice.dueDate.toLocaleDateString()}`);

    // Customer details
    doc.text(`Bill To:`, 50, 220);
    doc.fontSize(12).text(order.customer.name, 50, 240);
    doc.fontSize(10).text(order.customer.company || "");
    doc.text(order.customer.email);
    doc.text(order.customer.phone);

    // Line items table
    const tableTop = 320;
    doc.fontSize(10).text("Description", 50, tableTop);
    doc.text("Quantity", 300, tableTop);
    doc.text("Price", 380, tableTop);
    doc.text("Amount", 480, tableTop);
    doc
      .moveTo(50, tableTop + 15)
      .lineTo(550, tableTop + 15)
      .stroke();

    let y = tableTop + 25;
    invoice.items.forEach((item) => {
      doc.text(item.description, 50, y, { width: 240 });
      doc.text(item.quantity.toString(), 300, y);
      doc.text(`$${item.pricePerUnit.toFixed(2)}`, 380, y);
      doc.text(`$${item.amount.toFixed(2)}`, 480, y);
      y += 25;
    });

    // Totals
    y += 20;
    doc.moveTo(50, y).lineTo(550, y).stroke();
    y += 10;

    doc.text("Subtotal:", 400, y);
    doc.text(`$${invoice.subtotal.toFixed(2)}`, 480, y);
    y += 20;

    if (invoice.discount > 0) {
      doc.text("Discount:", 400, y);
      doc.text(`-$${invoice.discount.toFixed(2)}`, 480, y);
      y += 20;
    }

    doc.text("Tax (8%):", 400, y);
    doc.text(`$${invoice.tax.toFixed(2)}`, 480, y);
    y += 20;

    doc.text("Shipping:", 400, y);
    doc.text(`$${invoice.shippingCost.toFixed(2)}`, 480, y);
    y += 20;

    doc.moveTo(400, y).lineTo(550, y).stroke();
    y += 10;

    doc.fontSize(12).text("Total:", 400, y);
    doc.text(`$${invoice.total.toFixed(2)}`, 480, y);

    // Footer
    doc.fontSize(10).text("Thank you for your business!", 50, 700, {
      align: "center",
      width: 500,
    });
    doc.text("For questions, contact us at orders@bagcraft.com", {
      align: "center",
    });

    doc.end();

    stream.on("finish", async () => {
      invoice.pdfPath = pdfPath;
      await invoice.save();

      res.json({
        message: "Invoice generated successfully",
        invoice,
        downloadUrl: `/api/invoices/download/${invoice._id}`,
      });
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Get invoice by ID
router.get("/:id", auth, async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id)
      .populate("order")
      .populate("customer", "-password");

    if (!invoice) {
      return res.status(404).json({ message: "Invoice not found" });
    }

    // Verify customer owns this invoice
    if (invoice.customer._id.toString() !== req.customerId) {
      return res.status(403).json({ message: "Access denied" });
    }

    res.json(invoice);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Download invoice PDF
router.get("/download/:id", auth, async (req, res) => {
  try {
    const invoice = await Invoice.findById(req.params.id).populate("customer");

    if (!invoice) {
      return res.status(404).json({ message: "Invoice not found" });
    }

    // Verify customer owns this invoice
    if (invoice.customer._id.toString() !== req.customerId) {
      return res.status(403).json({ message: "Access denied" });
    }

    if (!invoice.pdfPath || !fs.existsSync(invoice.pdfPath)) {
      return res.status(404).json({ message: "Invoice PDF not found" });
    }

    res.download(invoice.pdfPath);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

// Get all invoices for customer
router.get("/", auth, async (req, res) => {
  try {
    const invoices = await Invoice.find({ customer: req.customerId })
      .populate("order")
      .sort({ createdAt: -1 });

    res.json(invoices);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error", error: error.message });
  }
});

module.exports = router;
