# KalamShop - E-Commerce Website

A modern, full-stack e-commerce application built with React (TypeScript), Vite for the frontend and Express.js for the backend.

## 🎯 Features

### Frontend Features
- **Product Listing**: Browse all products with ratings and reviews
- **Product Details**: View detailed product information, stock status, and features
- **Shopping Cart**: Add/remove items, update quantities
- **Checkout Flow**: Multi-step checkout (Shipping → Payment → Confirmation)
- **Responsive Design**: Mobile-friendly UI with modern styling
- **State Management**: React hooks for cart and navigation state

### Backend Features
- **Product API**: Get all products or specific product details
- **Order Management**: Create and retrieve orders
- **CORS Enabled**: Seamless frontend-backend communication
- **RESTful Architecture**: Clean API design

## 📁 Project Structure

```
my-client/                      # Frontend (React + TypeScript)
├── src/
│   ├── components/
│   │   └── Navbar.tsx          # Navigation component
│   ├── pages/
│   │   ├── ProductListing.tsx  # Product grid
│   │   ├── ProductDetails.tsx  # Single product view
│   │   ├── Cart.tsx            # Shopping cart
│   │   └── Checkout.tsx        # Checkout process
│   ├── App.tsx                 # Main app component
│   ├── App.css                 # Global styles
│   └── main.tsx                # Entry point
├── package.json
├── tsconfig.json
└── vite.config.ts

server/                         # Backend (Express.js)
├── routes/
│   ├── products.js            # Product endpoints
│   ├── orders.js              # Order endpoints
│   ├── index.js               # Home route
│   └── users.js               # User routes
├── bin/
│   └── www                     # Server startup
├── app.js                      # Express app configuration
├── package.json
└── public/                     # Static files
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd my-client
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will run on `http://localhost:5173`

### Backend Setup

1. Navigate to the server directory:
```bash
cd server
```

2. Install dependencies:
```bash
npm install
```

3. Start the backend server:
```bash
npm start
```

The backend will run on `http://localhost:3000`

## 📊 API Endpoints

### Products
- `GET /api/products` - Get all products
- `GET /api/products/:id` - Get specific product

### Orders
- `GET /api/orders` - Get all orders
- `GET /api/orders/:id` - Get specific order
- `POST /api/orders` - Create new order

### Request/Response Examples

#### Get All Products
```bash
GET http://localhost:3000/api/products
```

**Response:**
```json
[
  {
    "id": 1,
    "name": "Premium Wireless Headphones",
    "price": 79.99,
    "image": "🎧",
    "rating": 4.5,
    "reviews": 128,
    "description": "High-quality wireless headphones with noise cancellation",
    "stock": 25
  },
  ...
]
```

#### Create Order
```bash
POST http://localhost:3000/api/orders
Content-Type: application/json

{
  "items": [
    { "id": 1, "name": "Headphones", "price": 79.99, "quantity": 1 }
  ],
  "total": 87.89,
  "customer": {
    "firstName": "John",
    "lastName": "Doe",
    "email": "john@example.com",
    "address": "123 Main St"
  }
}
```

## 🎨 UI Components

### Navbar
- Logo/Brand name
- Navigation menu
- Cart count indicator

### Product Listing
- Responsive grid layout
- Product cards with images, ratings, and prices
- Click to view details

### Product Details
- Large product image
- Detailed description
- Star ratings and reviews
- Quantity selector
- Add to cart button
- Key features list

### Shopping Cart
- Item list with images and prices
- Quantity adjusters
- Remove item button
- Order summary with tax and shipping
- Checkout button

### Checkout
- Step indicator (Shipping → Payment → Confirmation)
- Shipping form (name, address, city, zip)
- Payment form (card details)
- Order confirmation with order number

## 🎯 Key Technologies

### Frontend
- **React 19**: UI library
- **TypeScript**: Type safety
- **Vite**: Fast build tool
- **CSS3**: Styling with gradients and animations

### Backend
- **Express.js**: Web framework
- **Node.js**: Runtime
- **CORS**: Cross-origin resource sharing
- **Morgan**: HTTP request logging

## 📱 Responsive Design

The application is fully responsive with breakpoints for:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (480px - 767px)
- Small Mobile (<480px)

## 🛒 User Flow

1. User lands on product listing page
2. Browse products with ratings and prices
3. Click on a product to view details
4. Add items to cart with desired quantity
5. View cart and modify items
6. Proceed to checkout
7. Enter shipping information
8. Enter payment information
9. View order confirmation with order number

## 🔒 Future Enhancements

- [ ] User authentication and accounts
- [ ] Payment gateway integration (Stripe, PayPal)
- [ ] Product search and filtering
- [ ] Categories and tags
- [ ] User reviews and ratings
- [ ] Wishlist functionality
- [ ] Order tracking
- [ ] Admin dashboard
- [ ] Product inventory management
- [ ] Database integration (MongoDB, PostgreSQL)
- [ ] Email notifications
- [ ] Analytics dashboard

## 📝 Development

### Code Structure
- Components are modular and reusable
- State management through React hooks (useState)
- Clean separation of concerns
- TypeScript for type safety
- CSS organized by component

### Building for Production

**Frontend:**
```bash
cd my-client
npm run build
```

**Backend:**
The backend is ready to deploy as-is. In production, add:
- Environment variables for configuration
- Database connection
- Authentication middleware
- Error handling and logging

## 🤝 Contributing

Feel free to fork this project and submit pull requests for any improvements.

## 📄 License

This project is open source and available under the MIT License.

## 📧 Support

For issues and questions, please create an issue in the repository.

---

**Happy Shopping! 🛍️**
