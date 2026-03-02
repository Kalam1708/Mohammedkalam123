const mongoose = require('./db');
const Product = require('./models/Product');

const sampleProducts = [
  {
    productId: 1,
    name: 'Premium Wireless Headphones',
    price: 79.99,
    image: '🎧',
    rating: 4.5,
    reviews: 128,
    description: 'High-quality wireless headphones with noise cancellation and 30-hour battery life.',
    stock: 25
  },
  {
    productId: 2,
    name: 'Ultra-Fast USB-C Cable',
    price: 19.99,
    image: '🔌',
    rating: 4.8,
    reviews: 256,
    description: 'Fast charging USB-C cable with reinforced design for durability.',
    stock: 100
  },
  {
    productId: 3,
    name: 'Portable Power Bank',
    price: 49.99,
    image: '🔋',
    rating: 4.6,
    reviews: 189,
    description: '20000mAh portable power bank with fast charging capability.',
    stock: 45
  },
  {
    productId: 4,
    name: 'Smart Watch Pro',
    price: 299.99,
    image: '⌚',
    rating: 4.7,
    reviews: 342,
    description: 'Advanced smartwatch with health tracking and fitness monitoring.',
    stock: 15
  },
  {
    productId: 5,
    name: 'Wireless Mouse',
    price: 39.99,
    image: '🖱️',
    rating: 4.4,
    reviews: 95,
    description: 'Ergonomic wireless mouse with precision tracking.',
    stock: 60
  },
  {
    productId: 6,
    name: 'Mechanical Keyboard',
    price: 129.99,
    image: '⌨️',
    rating: 4.9,
    reviews: 201,
    description: 'Professional mechanical keyboard with RGB lighting.',
    stock: 30
  }
];

async function seed() {
  try {
    const count = await Product.countDocuments();
    if (count === 0) {
      await Product.insertMany(sampleProducts);
      console.log('Inserted sample products');
    } else {
      console.log('Products already exist in DB, skipping seeding');
    }
  } catch (err) {
    console.error('Seeding error:', err);
  } finally {
    mongoose.connection.close();
  }
}

seed();
