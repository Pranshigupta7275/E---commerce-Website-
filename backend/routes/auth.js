const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/authMiddleware');

// Import all necessary controller functions
const { 
    register, 
    login, 
    getLoggedInUser 
} = require('../controllers/authController');

// Define the routes
router.post('/register', register);
router.post('/login', login);

// This route is protected by the 'protect' middleware
router.get('/user', protect, getLoggedInUser);

module.exports = router;