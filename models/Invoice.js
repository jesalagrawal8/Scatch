const mongoose = require("mongoose");

const invoiceSchema = new mongoose.Schema(
  {
    invoiceNumber: {
      type: String,
      required: true,
      unique: true,
    },
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: true,
    },
    customer: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Customer",
      required: true,
    },
    invoiceDate: {
      type: Date,
      default: Date.now,
    },
    dueDate: {
      type: Date,
      required: true,
    },
    items: [
      {
        description: String,
        quantity: Number,
        pricePerUnit: Number,
        amount: Number,
      },
    ],
    subtotal: Number,
    tax: Number,
    discount: Number,
    shippingCost: Number,
    total: Number,
    paymentStatus: {
      type: String,
      enum: ["unpaid", "partial", "paid"],
      default: "unpaid",
    },
    paidAmount: {
      type: Number,
      default: 0,
    },
    notes: String,
    pdfPath: String,
  },
  {
    timestamps: true,
  }
);

// Generate invoice number before saving
invoiceSchema.pre("save", async function (next) {
  if (this.isNew) {
    const count = await mongoose.model("Invoice").countDocuments();
    const year = new Date().getFullYear();
    this.invoiceNumber = `INV-${year}-${String(count + 1).padStart(5, "0")}`;
  }
  next();
});

module.exports = mongoose.model("Invoice", invoiceSchema);
