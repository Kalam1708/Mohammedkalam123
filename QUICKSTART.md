# Quick Start Guide - KalamShop E-Commerce

## ⚡ Quick Setup (5 minutes)

### Step 1: Install Backend Dependencies
```bash
cd server
npm install
npm start
```
✅ Backend running on http://localhost:3000

### Step 2: Install Frontend Dependencies (in a new terminal)
```bash
cd my-client
npm install
npm run dev
```
✅ Frontend running on http://localhost:5173

### Step 3: Open in Browser
Visit: `http://localhost:5173`

---

## 🛒 Testing the Application

### Try These Actions:

1. **Browse Products**
   - See all 6 sample products on the home page
   - Products include: Headphones, USB Cable, Power Bank, Smartwatch, Mouse, Keyboard

2. **View Product Details**
   - Click "View Details" on any product
   - See full description, rating, stock status, and features

3. **Add to Cart**
   - Adjust quantity using +/- buttons
   - Click "Add to Cart"
   - View cart count in navbar

4. **Manage Cart**
   - Click cart icon to view items
   - Adjust quantities or remove items
   - See order summary with tax and shipping

5. **Complete Checkout**
   - Enter shipping information
   - Enter payment details
   - Receive order confirmation with order number

---

## 📊 Product Sample Data

```
1. Premium Wireless Headphones - $79.99 ⭐4.5
2. Ultra-Fast USB-C Cable - $19.99 ⭐4.8
3. Portable Power Bank - $49.99 ⭐4.6
4. Smart Watch Pro - $299.99 ⭐4.7
5. Wireless Mouse - $39.99 ⭐4.4
6. Mechanical Keyboard - $129.99 ⭐4.9
```

---

## 🔌 API Endpoints Available

### Products API
```
GET http://localhost:3000/api/products
GET http://localhost:3000/api/products/1
```

### Orders API
```
GET http://localhost:3000/api/orders
POST http://localhost:3000/api/orders
GET http://localhost:3000/api/orders/:id
```

---

## 💡 Key Features

✅ Product Listing with Ratings
✅ Product Details Page
✅ Shopping Cart Management
✅ Multi-step Checkout Process
✅ Order Confirmation
✅ Responsive Mobile Design
✅ Modern UI with Gradients
✅ TypeScript for Type Safety
✅ RESTful API Backend

---

## 🐛 Troubleshooting

### Frontend not connecting to backend?
- Make sure backend is running on port 3000
- Check CORS is enabled in server/app.js
- Frontend tries to fetch from http://localhost:3000

### CORS Error?
- Backend is configured with CORS enabled
- If issues persist, check that the correct ports are being used

### Port Already in Use?
- Frontend default: 5173
- Backend default: 3000
- Change ports in vite.config.ts or server/bin/www if needed

---

## 📁 Important Files

| File | Purpose |
|------|---------|
| my-client/src/App.tsx | Main React app component |
| my-client/src/App.css | All styling |
| server/routes/products.js | Product API |
| server/routes/orders.js | Order API |
| server/app.js | Express configuration |

---

## 🚀 Next Steps

1. **Customize**: Edit sample products in `server/routes/products.js`
2. **Styling**: Modify colors in `my-client/src/App.css`
3. **Database**: Connect a real database instead of sample data
4. **Payment**: Integrate payment gateway (Stripe, PayPal)
5. **Auth**: Add user authentication
6. **Deploy**: Deploy to Heroku, Vercel, or AWS

---

## 📱 Desktop vs Mobile

The app is fully responsive:
- **Desktop**: Side-by-side layouts, hover effects
- **Tablet**: Adjusted grid and spacing
- **Mobile**: Single column, optimized touch targets

---

**Enjoy building your e-commerce store! 🎉**
