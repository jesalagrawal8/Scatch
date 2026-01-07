const mongoose = require("mongoose");
const dotenv = require("dotenv");
const bcrypt = require("bcryptjs");
const Customer = require("./models/Customer");
const Order = require("./models/Order");
const Bag = require("./models/Bag");

dotenv.config();

const testCustomers = [
  {
    name: "Sarah Johnson",
    email: "sarah.johnson@techinnovate.com",
    password: "password123",
    phone: "+1-555-0101",
    companyName: "Tech Innovate Inc.",
    address: "123 Innovation Drive, Silicon Valley, CA 94025, USA",
  },
  {
    name: "Michael Chen",
    email: "michael.chen@greenearth.org",
    password: "password123",
    phone: "+1-555-0102",
    companyName: "Green Earth Organization",
    address: "456 Eco Street, Portland, OR 97201, USA",
  },
  {
    name: "Emily Rodriguez",
    email: "emily.r@megamart.com",
    password: "password123",
    phone: "+1-555-0103",
    companyName: "MegaMart Retail",
    address: "789 Shopping Plaza, New York, NY 10001, USA",
  },
  {
    name: "David Thompson",
    email: "d.thompson@sportspro.com",
    password: "password123",
    phone: "+1-555-0104",
    companyName: "SportsPro Equipment",
    address: "321 Athletic Way, Denver, CO 80202, USA",
  },
  {
    name: "Lisa Anderson",
    email: "lisa.anderson@eventmagic.com",
    password: "password123",
    phone: "+1-555-0105",
    companyName: "Event Magic LLC",
    address: "654 Conference Blvd, Chicago, IL 60601, USA",
  },
];

const seedTestData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    console.log("📦 Connected to MongoDB");

    // Get all bags for creating orders
    const bags = await Bag.find();
    if (bags.length === 0) {
      console.log("❌ No bags found! Run seedBags.js first");
      process.exit(1);
    }

    // Clear existing test data (optional)
    // await Customer.deleteMany({ email: { $in: testCustomers.map(c => c.email) } });
    // await Order.deleteMany({});
    // console.log("🗑️  Cleared existing test data");

    // Create test customers with hashed passwords
    const createdCustomers = [];
    for (const customerData of testCustomers) {
      const existingCustomer = await Customer.findOne({
        email: customerData.email,
      });

      if (existingCustomer) {
        console.log(`✅ Customer exists: ${customerData.email}`);
        createdCustomers.push(existingCustomer);
        continue;
      }

      const hashedPassword = await bcrypt.hash(customerData.password, 10);
      const customer = await Customer.create({
        ...customerData,
        password: hashedPassword,
      });
      createdCustomers.push(customer);
      console.log(`✅ Created customer: ${customer.name}`);
    }

    // Create test orders for each customer
    const orderStatuses = [
      "pending",
      "confirmed",
      "in-production",
      "shipped",
      "delivered",
    ];
    let totalOrders = 0;

    for (let i = 0; i < createdCustomers.length; i++) {
      const customer = createdCustomers[i];
      const numOrders = Math.floor(Math.random() * 3) + 1; // 1-3 orders per customer

      for (let j = 0; j < numOrders; j++) {
        // Select random bags for this order
        const numItems = Math.floor(Math.random() * 3) + 1; // 1-3 items per order
        const orderItems = [];

        for (let k = 0; k < numItems; k++) {
          const randomBag = bags[Math.floor(Math.random() * bags.length)];
          const quantity = Math.floor(Math.random() * 450) + 50; // 50-500 units
          const selectedSize =
            randomBag.sizes[Math.floor(Math.random() * randomBag.sizes.length)];
          const selectedColor =
            randomBag.availableColors[
              Math.floor(Math.random() * randomBag.availableColors.length)
            ];

          // Calculate price with bulk discount
          let unitPrice = selectedSize.basePrice;
          let discountPercentage = 0;

          for (const discount of randomBag.bulkDiscounts) {
            if (quantity >= discount.minQuantity) {
              discountPercentage = discount.discountPercentage;
            }
          }

          const discountAmount =
            unitPrice * quantity * (discountPercentage / 100);
          const subtotal = unitPrice * quantity - discountAmount;

          orderItems.push({
            bag: randomBag._id,
            quantity,
            unitPrice,
            size: selectedSize.name,
            color: selectedColor.name,
            customization: {
              logoText: customer.companyName,
              logoPlacement: "Center Front",
              specialInstructions: `Custom order for ${customer.companyName}`,
            },
            subtotal,
          });
        }

        // Calculate order totals
        const itemsSubtotal = orderItems.reduce(
          (sum, item) => sum + item.subtotal,
          0
        );
        const tax = itemsSubtotal * 0.08;
        const shipping = itemsSubtotal > 5000 ? 0 : 150;
        const totalAmount = itemsSubtotal;
        const grandTotal = itemsSubtotal + tax + shipping;

        // Generate order number
        const orderCount = await Order.countDocuments();
        const orderNumber = `ORD-${new Date().getFullYear()}-${String(
          orderCount + 1
        ).padStart(5, "0")}`;

        // Create order
        const order = await Order.create({
          orderNumber,
          customer: customer._id,
          items: orderItems,
          shippingAddress: {
            street: customer.address.split(",")[0],
            city: customer.address.split(",")[1] || "City",
            state: customer.address.split(",")[2] || "State",
            zipCode: "12345",
            country: "USA",
          },
          totalAmount,
          tax,
          shippingCost: shipping,
          discount: 0,
          grandTotal,
          status:
            orderStatuses[Math.floor(Math.random() * orderStatuses.length)],
          createdAt: new Date(
            Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000
          ), // Last 30 days
        });

        // Update customer statistics
        customer.totalOrders += 1;
        customer.totalSpent += totalAmount;
        customer.isExistingCustomer = true;
        await customer.save();

        totalOrders++;
        console.log(
          `📦 Created order ${order.orderNumber} for ${customer.name}`
        );
      }
    }

    console.log(`\n✅ Test data seeding complete!`);
    console.log(`📊 Summary:`);
    console.log(`   - Customers: ${createdCustomers.length}`);
    console.log(`   - Orders: ${totalOrders}`);
    console.log(
      `   - Total Items: ${totalOrders * 2} (average 2 items per order)`
    );
    console.log(`\n🔐 Login Credentials (all passwords: password123):`);
    testCustomers.forEach((c) => {
      console.log(`   - ${c.email}`);
    });

    mongoose.connection.close();
    console.log("\n👋 Database connection closed");
  } catch (error) {
    console.error("❌ Error seeding test data:", error);
    process.exit(1);
  }
};

seedTestData();
