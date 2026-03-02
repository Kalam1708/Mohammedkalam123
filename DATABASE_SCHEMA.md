# E-Commerce Database Schema & Implementation Guide

## 📊 Database Schema (for future MongoDB/PostgreSQL integration)

### Collections/Tables

#### 1. Products Collection
```javascript
{
  _id: ObjectId,
  productId: Number,
  name: String,
  description: String,
  price: Number,
  category: String,
  image: String,
  rating: Number,
  reviews: Number,
  stock: Number,
  sku: String,
  specifications: {
    color: String,
    size: String,
    weight: String,
    dimensions: String
  },
  tags: [String],
  createdAt: Date,
  updatedAt: Date
}
```

#### 2. Users Collection
```javascript
{
  _id: ObjectId,
  email: String (unique),
  firstName: String,
  lastName: String,
  password: String (hashed),
  phone: String,
  addresses: [{
    type: String,
    street: String,
    city: String,
    state: String,
    zipCode: String,
    isDefault: Boolean
  }],
  paymentMethods: [{
    cardNumber: String (encrypted),
    expiryDate: String,
    cardholderName: String
  }],
  role: String, // 'customer', 'admin'
  createdAt: Date,
  updatedAt: Date
}
```

#### 3. Orders Collection
```javascript
{
  _id: ObjectId,
  orderId: String (unique),
  userId: ObjectId (reference to Users),
  items: [{
    productId: Number,
    name: String,
    price: Number,
    quantity: Number,
    subtotal: Number
  }],
  shippingAddress: {
    firstName: String,
    lastName: String,
    street: String,
    city: String,
    state: String,
    zipCode: String,
    country: String
  },
  billingAddress: {
    // Same structure as shippingAddress
  },
  paymentMethod: {
    type: String, // 'credit_card', 'debit_card', 'paypal', etc.
    last4Digits: String
  },
  subtotal: Number,
  tax: Number,
  shipping: Number,
  total: Number,
  status: String, // 'pending', 'processing', 'shipped', 'delivered', 'cancelled'
  trackingNumber: String,
  notes: String,
  createdAt: Date,
  updatedAt: Date
}
```

#### 4. Cart Collection
```javascript
{
  _id: ObjectId,
  userId: ObjectId (reference to Users),
  items: [{
    productId: Number,
    quantity: Number,
    addedAt: Date
  }],
  lastUpdated: Date,
  expiresAt: Date
}
```

#### 5. Reviews Collection
```javascript
{
  _id: ObjectId,
  productId: Number,
  userId: ObjectId (reference to Users),
  rating: Number (1-5),
  title: String,
  comment: String,
  helpful: Number,
  createdAt: Date,
  updatedAt: Date
}
```

#### 6. Categories Collection
```javascript
{
  _id: ObjectId,
  name: String (unique),
  description: String,
  image: String,
  parentCategory: ObjectId, // For subcategories
  slug: String,
  createdAt: Date,
  updatedAt: Date
}
```

---

## 🔄 API Endpoints (Enhanced)

### Authentication
```
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/logout
GET    /api/auth/me
POST   /api/auth/refresh-token
```

### Products
```
GET    /api/products                 # Get all products (with filtering, pagination)
GET    /api/products/:id             # Get single product
POST   /api/products                 # Create product (admin)
PUT    /api/products/:id             # Update product (admin)
DELETE /api/products/:id             # Delete product (admin)
GET    /api/products/search          # Search products
GET    /api/categories               # Get categories
GET    /api/products/category/:name  # Get products by category
```

### Users
```
GET    /api/users/:id                # Get user profile
PUT    /api/users/:id                # Update profile
GET    /api/users/:id/addresses      # Get user addresses
POST   /api/users/:id/addresses      # Add address
PUT    /api/users/:id/addresses/:aid # Update address
DELETE /api/users/:id/addresses/:aid # Delete address
```

### Cart
```
GET    /api/cart                     # Get user's cart
POST   /api/cart/items               # Add item to cart
PUT    /api/cart/items/:productId    # Update item quantity
DELETE /api/cart/items/:productId    # Remove item from cart
DELETE /api/cart                     # Clear cart
```

### Orders
```
GET    /api/orders                   # Get user's orders
GET    /api/orders/:id               # Get order details
POST   /api/orders                   # Create order
PUT    /api/orders/:id               # Update order (admin)
DELETE /api/orders/:id               # Cancel order
GET    /api/orders/:id/tracking      # Get tracking info
```

### Reviews
```
GET    /api/reviews/product/:id      # Get product reviews
POST   /api/reviews                  # Create review
PUT    /api/reviews/:id              # Update review
DELETE /api/reviews/:id              # Delete review
```

### Admin
```
GET    /api/admin/dashboard          # Dashboard stats
GET    /api/admin/orders             # All orders
GET    /api/admin/users              # All users
GET    /api/admin/products           # Manage products
POST   /api/admin/analytics          # Analytics data
```

---

## 🔐 Security Considerations

### 1. Password Security
```javascript
// Hash passwords using bcrypt
const bcrypt = require('bcrypt');

router.post('/register', async (req, res) => {
  const hashedPassword = await bcrypt.hash(req.body.password, 10);
  // Save user with hashed password
});
```

### 2. Authentication & Authorization
```javascript
// JWT Token based auth
const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
  const token = req.headers.authorization?.split(' ')[1];
  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    res.status(401).json({ error: 'Unauthorized' });
  }
};
```

### 3. Input Validation
```javascript
// Use validator library
const { body, validationResult } = require('express-validator');

router.post('/orders', [
  body('email').isEmail(),
  body('total').isNumeric(),
  body('items').isArray()
], (req, res) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  // Process order
});
```

### 4. Data Encryption
```javascript
// Encrypt sensitive data
const crypto = require('crypto');

const encryptCardNumber = (cardNumber) => {
  const cipher = crypto.createCipher('aes-256-cbc', process.env.ENCRYPTION_KEY);
  let encrypted = cipher.update(cardNumber, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  return encrypted;
};
```

### 5. Rate Limiting
```javascript
const rateLimit = require('express-rate-limit');

const limiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100 // 100 requests per windowMs
});

app.use('/api/', limiter);
```

---

## 📦 Installation Steps for Database

### For MongoDB:

1. **Install MongoDB Driver**
```bash
npm install mongoose
```

2. **Connect to MongoDB**
```javascript
const mongoose = require('mongoose');

mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true
});
```

3. **Create Schemas**
```javascript
const productSchema = new mongoose.Schema({
  name: String,
  price: Number,
  description: String,
  // ... other fields
});

const Product = mongoose.model('Product', productSchema);
```

### For PostgreSQL:

1. **Install PostgreSQL Driver**
```bash
npm install pg sequelize
```

2. **Setup Sequelize**
```javascript
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: 'postgres'
  }
);
```

3. **Define Models**
```javascript
const Product = sequelize.define('Product', {
  name: Sequelize.STRING,
  price: Sequelize.FLOAT,
  description: Sequelize.TEXT,
  // ... other fields
});
```

---

## 🚀 Environment Variables

Create `.env` file in server directory:

```
NODE_ENV=development
PORT=3000
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/dbname
# OR
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=password
DB_NAME=ecommerce

JWT_SECRET=your_jwt_secret_key
ENCRYPTION_KEY=your_encryption_key

STRIPE_API_KEY=your_stripe_key
PAYPAL_CLIENT_ID=your_paypal_id

SMTP_HOST=smtp.gmail.com
SMTP_PORT=587
SMTP_USER=your_email@gmail.com
SMTP_PASSWORD=your_app_password
```

---

## 📝 Migration Example

```javascript
// Migration script to move from demo data to database
const mongoose = require('mongoose');
const demoProducts = require('./demo-data/products.json');

async function migrateProducts() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);
    
    // Clear existing products
    await Product.deleteMany({});
    
    // Insert demo data
    await Product.insertMany(demoProducts);
    
    console.log('Migration completed successfully');
    process.exit(0);
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  }
}

migrateProducts();
```

---

## ✨ Advanced Features

### 1. Search & Filtering
```javascript
router.get('/api/products/search', (req, res) => {
  const { q, category, minPrice, maxPrice, rating } = req.query;
  
  let query = {};
  if (q) query.name = { $regex: q, $options: 'i' };
  if (category) query.category = category;
  if (minPrice) query.price = { $gte: minPrice };
  if (maxPrice) query.price = { ...query.price, $lte: maxPrice };
  if (rating) query.rating = { $gte: rating };
  
  Product.find(query).then(products => res.json(products));
});
```

### 2. Pagination
```javascript
router.get('/api/products', (req, res) => {
  const page = req.query.page || 1;
  const limit = req.query.limit || 10;
  const skip = (page - 1) * limit;
  
  Product.find()
    .skip(skip)
    .limit(limit)
    .then(products => res.json(products));
});
```

### 3. Wishlist
```javascript
router.post('/api/users/:userId/wishlist/:productId', (req, res) => {
  User.findByIdAndUpdate(
    req.params.userId,
    { $addToSet: { wishlist: req.params.productId } }
  ).then(() => res.json({ success: true }));
});
```

---

**This foundation prepares your e-commerce app for production-ready database integration! 🚀**
