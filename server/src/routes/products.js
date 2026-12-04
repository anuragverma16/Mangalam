const express = require('express');
const Product = require('../models/Product');

const router = express.Router();

router.get('/', async (_request, response, next) => {
  try {
    const products = await Product.find({ category: { $in: ['women', 'kids'] } }).sort({ createdAt: -1 });
    response.json({ products });
  } catch (error) {
    next(error);
  }
});

module.exports = router;
