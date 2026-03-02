var express = require('express');
var router = express.Router();

// In-memory orders storage (in production, use a database)
let orders = [];

// Create an order
router.post('/', function(req, res, next) {
  const order = {
    id: `ORD-${Date.now()}`,
    items: req.body.items,
    total: req.body.total,
    customer: req.body.customer,
    status: 'pending',
    createdAt: new Date()
  };
  
  orders.push(order);
  res.status(201).json(order);
});

// Get all orders
router.get('/', function(req, res, next) {
  res.json(orders);
});

// Get order by ID
router.get('/:id', function(req, res, next) {
  const order = orders.find(o => o.id === req.params.id);
  if (order) {
    res.json(order);
  } else {
    res.status(404).json({ error: 'Order not found' });
  }
});

module.exports = router;
