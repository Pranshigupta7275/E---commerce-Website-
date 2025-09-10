const User = require('../models/User');

exports.getCart = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).populate('cart.product');
        if (!user) return res.status(404).json({ msg: 'User not found' });
        res.json(user.cart);
    } catch (err) {
        res.status(500).send('Server Error');
    }
};

exports.addToCart = async (req, res) => {
    // ... your add to cart logic
};

exports.removeFromCart = async (req, res) => {
    // ... your remove from cart logic
};