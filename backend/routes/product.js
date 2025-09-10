const express = require('express');
const router = express.Router();

const {
    getProducts,
    createProduct,
    updateProduct, // Import new functions
    deleteProduct, // Import new functions
} = require('../controllers/productsController');

// GET all products & POST a new product
router.route('/')
    .get(getProducts)
    .post(createProduct);

// PUT (update) and DELETE a specific product by its ID
router.route('/:id')
    .put(updateProduct)
    .delete(deleteProduct);

module.exports = router;