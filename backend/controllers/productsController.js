// backend/controllers/productsController.js

const Product = require('../models/product');

// @desc    Get all products
// @route   GET /api/products
exports.getProducts = async (req, res) => {
    try {
        const { category, price_lte } = req.query;
        let filter = {};

        // FIX: Make the category filter case-insensitive
        if (category) {
            filter.category = { $regex: category, $options: 'i' };
        }

        if (price_lte) {
            filter.price = { $lte: Number(price_lte) };
        }

        const products = await Product.find(filter);
        res.json(products);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// ... your createProduct, updateProduct, and deleteProduct functions ...
exports.createProduct = async (req, res) => { /* ... */ };
exports.updateProduct = async (req, res) => { /* ... */ };
exports.deleteProduct = async (req, res) => { /* ... */ };