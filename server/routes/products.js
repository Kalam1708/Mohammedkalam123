var express = require('express');
var router = express.Router();
var mongoose = require('mongoose');
var Product;
try {
  Product = require('../models/Product');
} catch (err) {
  // if model not present, fallback to empty
  console.warn('Product model not available:', err.message);
}

/* GET products listing. */
router.get('/', async function(req, res, next) {
  if (Product && mongoose.connection.readyState === 1) {
    try {
      const products = await Product.find().lean();
      return res.json(products);
    } catch (err) {
      return next(err);
    }
  }

  // Fallback: return sample static products
  const fallback = [
    { id: 1, name: 'Vintage Camera', price: 149.99, description: 'A retro-style camera with manual controls and classic design.', image: '/images/camera.jpg', category: 'Cameras' },
    { id: 2, name: 'Leather Backpack', price: 89.99, description: 'Durable leather backpack perfect for everyday carry and travel.', image: '/images/backpack.jpg', category: 'Bags' },
    { id: 3, name: 'Wireless Headphones', price: 199.99, description: 'Noise-cancelling over-ear headphones with long battery life.', image: '/images/headphones.jpg', category: 'Audio' }
  ];
  res.json(fallback);
});

/* GET product by id. */
router.get('/:id', async function(req, res, next) {
  const idParam = req.params.id;

  if (Product && mongoose.connection.readyState === 1) {
    try {
      // try by ObjectId first, then by numeric id field
      let product = null;
      if (mongoose.Types.ObjectId.isValid(idParam)) {
        product = await Product.findById(idParam).lean();
      }
      if (!product) {
        product = await Product.findOne({ id: parseInt(idParam, 10) }).lean();
      }
      if (!product) return res.status(404).json({ error: 'Product not found' });
      return res.json(product);
    } catch (err) {
      return next(err);
    }
  }

  // Fallback: static sample lookup
  const fallback = [
    { id: 1, name: 'Vintage Camera', price: 149.99, description: 'A retro-style camera with manual controls and classic design.', image: '/images/camera.jpg', category: 'Cameras' },
    { id: 2, name: 'Leather Backpack', price: 89.99, description: 'Durable leather backpack perfect for everyday carry and travel.', image: '/images/backpack.jpg', category: 'Bags' },
    { id: 3, name: 'Wireless Headphones', price: 199.99, description: 'Noise-cancelling over-ear headphones with long battery life.', image: '/images/headphones.jpg', category: 'Audio' }
  ];
  const pid = parseInt(idParam, 10);
  const product = fallback.find(p => p.id === pid);
  if (!product) return res.status(404).json({ error: 'Product not found' });
  res.json(product);
});

module.exports = router;{
    name: 'Wireless Mouse',{
    price: 39.99,
    image: '🖱️',
    rating: 4.4,
    reviews: 95,
    description: 'Ergonomic wireless mouse with precision tracking.',
    stock: 60
    }
};
  {
    id: 6,{
    name: 'Mechanical Keyboard',
    price: 129.99,
    image: '⌨️',
    rating: 4.9,
    reviews: 201,
    description: 'Professional mechanical keyboard with RGB lighting.',
    stock: 30
  }
};

// Get all products
router.get('/', function(req, res, next) {
  res.json(products);
});

// Get product by ID
router.get('/:id', function(req, res, next) {
  const product = products.find(p => p.id === parseInt(req.params.id));
  if (product) {
    res.json(product);
  } else {
    res.status(404).json({ error: 'Product not found' });
  }
});

module.exports = router;
