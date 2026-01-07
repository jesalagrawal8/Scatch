# BagCraft Manufacturing - Full Stack MERN Website

A complete, production-ready bag manufacturing website built with the MERN stack (MongoDB, Express, React, Node.js). This application allows businesses to order bulk custom bags with an intuitive interface, customer management, order tracking, and invoice generation.

## ✨ Features

### Customer Features

- 🎨 **Attractive & Engaging UI** - Modern dark theme with smooth animations
- 🛍️ **Product Catalog** - Browse various bag types with filtering and search
- ⚙️ **Custom Orders** - Select size, color, quantity, and add custom logos
- 📦 **Bulk Ordering** - Minimum order quantities with automatic bulk discounts
- 👤 **Customer Accounts** - Registration, login, and profile management
- 📊 **Dashboard** - Overview of orders, spending, and account status
- 🧾 **Invoice Generation** - Automatic PDF invoice creation for orders
- 📋 **Order Tracking** - Real-time order status updates
- 🛒 **Shopping Cart** - Add multiple items before checkout
- 💰 **Dynamic Pricing** - Automatic discount calculation based on quantity
- 📱 **Responsive Design** - Works perfectly on all devices

### Technical Features

- 🔐 **JWT Authentication** - Secure user authentication
- 📝 **Customer History** - Track existing vs new customers
- 💳 **Invoice System** - PDF generation with PDFKit
- 🎯 **Smart Routing** - Protected routes for authenticated users
- 🔔 **Toast Notifications** - User-friendly feedback system
- 🎭 **Context API** - Efficient state management
- 🌐 **RESTful API** - Clean and organized backend structure
- 📊 **Data Validation** - Express-validator for data integrity

## 🚀 Tech Stack

### Backend

- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing
- **PDFKit** - Invoice generation

### Frontend

- **React** - UI library
- **React Router** - Navigation
- **Axios** - API requests
- **React Icons** - Icon library
- **React Toastify** - Notifications
- **Framer Motion** - Animations (optional)

## 📋 Prerequisites

Before running this application, make sure you have:

- Node.js (v14 or higher)
- MongoDB (local or Atlas)
- npm or yarn

## 🛠️ Installation & Setup

### 1. Clone and Install Dependencies

```bash
# Navigate to project directory
cd d:\Scatch

# Install backend dependencies
npm install

# Install frontend dependencies
cd client
npm install
cd ..
```

### 2. Environment Configuration

Create a `.env` file in the root directory (already created):

```env
PORT=5000
MONGODB_URI=mongodb://localhost:27017/bagcraft
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production
NODE_ENV=development
```

**Important:** Change `JWT_SECRET` to a strong random string in production!

### 3. Start MongoDB

Make sure MongoDB is running:

```bash
# If using local MongoDB
mongod
```

Or use MongoDB Atlas (cloud) by updating `MONGODB_URI` in `.env`

### 4. Seed Sample Data

Populate the database with sample bags:

```bash
node seedBags.js
```

### 5. Run the Application

#### Development Mode (both servers)

```bash
npm run dev
```

This starts:

- Backend server on `http://localhost:5000`
- React app on `http://localhost:3000`

#### Production Mode

```bash
# Build React app
cd client
npm run build
cd ..

# Start production server
npm start
```

## 📱 Application Structure

```
d:\Scatch\
├── client/                 # React frontend
│   ├── public/
│   └── src/
│       ├── components/     # Reusable components
│       ├── context/        # React Context (Auth, Cart)
│       ├── pages/          # Page components
│       ├── utils/          # API utilities
│       ├── App.js
│       └── index.js
├── models/                 # Mongoose models
│   ├── Bag.js
│   ├── Customer.js
│   ├── Order.js
│   └── Invoice.js
├── routes/                 # Express routes
│   ├── bagRoutes.js
│   ├── customerRoutes.js
│   ├── orderRoutes.js
│   └── invoiceRoutes.js
├── middleware/             # Custom middleware
│   └── auth.js
├── invoices/              # Generated invoices
├── server.js              # Express server
├── seedBags.js           # Database seeder
└── package.json
```

## 🎯 Key Features Explained

### 1. Customer Management

- New customers are automatically tracked
- Existing customers see their history
- Profile updates save customer information
- Total orders and spending tracked

### 2. Order Customization

- Select from multiple sizes
- Choose from available colors
- Add custom logo and text
- Specify quantity (minimum 50 units)
- Automatic bulk discount application

### 3. Pricing System

- Base price per unit
- Automatic discounts for bulk orders
- Tax calculation (8%)
- Free shipping over $5,000
- Real-time total calculation

### 4. Invoice Generation

- Automatic PDF creation
- Professional invoice layout
- Includes all order details
- Downloadable from order page

## 🔑 API Endpoints

### Authentication

- `POST /api/customers/register` - Register new customer
- `POST /api/customers/login` - Login customer
- `GET /api/customers/profile` - Get profile (auth required)
- `PUT /api/customers/profile` - Update profile (auth required)

### Bags

- `GET /api/bags` - Get all bags (with filters)
- `GET /api/bags/:id` - Get single bag
- `POST /api/bags` - Create bag (admin)
- `PUT /api/bags/:id` - Update bag (admin)

### Orders

- `POST /api/orders` - Create order (auth required)
- `GET /api/orders` - Get customer orders (auth required)
- `GET /api/orders/:id` - Get single order (auth required)
- `PATCH /api/orders/:id/cancel` - Cancel order (auth required)

### Invoices

- `POST /api/invoices/generate/:orderId` - Generate invoice
- `GET /api/invoices/:id` - Get invoice details
- `GET /api/invoices/download/:id` - Download PDF
- `GET /api/invoices` - Get all customer invoices

## 🎨 Customization

### Colors (in client/src/index.css)

```css
--primary-color: #2563eb; /* Main brand color */
--secondary-color: #f59e0b; /* Accent color */
--accent-color: #10b981; /* Success/highlight */
```

### Minimum Order Quantity

Update in models/Bag.js or per bag in the catalog

### Bulk Discounts

Customize in models/Bag.js `bulkDiscounts` array

### Tax Rate

Change in routes/orderRoutes.js (currently 8%)

## 🚀 Deployment

### Backend Deployment (e.g., Heroku, Railway)

1. Set environment variables
2. Update `MONGODB_URI` to production database
3. Change `JWT_SECRET` to secure value
4. Set `NODE_ENV=production`

### Frontend Deployment (e.g., Vercel, Netlify)

1. Build the React app: `cd client && npm run build`
2. Deploy the `client/build` folder
3. Update API URL if backend is on different domain

## 🛡️ Security Considerations

- ✅ JWT tokens for authentication
- ✅ Password hashing with bcryptjs
- ✅ Protected API routes
- ✅ Environment variables for secrets
- ⚠️ Add rate limiting for production
- ⚠️ Add helmet for security headers
- ⚠️ Implement HTTPS in production

## 📝 Future Enhancements

- [ ] Admin dashboard for order management
- [ ] Email notifications
- [ ] Payment gateway integration
- [ ] Real-time order status updates
- [ ] Advanced analytics
- [ ] Multi-language support
- [ ] Export orders to CSV
- [ ] Customer reviews and ratings

## 🐛 Troubleshooting

### MongoDB Connection Error

- Ensure MongoDB is running
- Check `MONGODB_URI` in `.env`
- Verify network connectivity

### Port Already in Use

- Change `PORT` in `.env`
- Kill process using the port

### React Not Loading

- Clear browser cache
- Delete `node_modules` and reinstall
- Check console for errors

## 📄 License

This project is created for educational and commercial purposes. Feel free to use and modify as needed.

## 👨‍💻 Support

For issues or questions, please create an issue in the repository or contact support.

---

**Built with ❤️ using MERN Stack**
