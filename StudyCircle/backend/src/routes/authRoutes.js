const express = require('express');
const rateLimit = require('express-rate-limit');
const { register, login } = require('../controllers/authController');
const { registerRules, loginRules } = require('../middleware/validate');
const { asyncHandler } = require('../middleware/errorMiddleware');

const router = express.Router();

// Slows down password-guessing; only failed attempts count.
const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 50,
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  message: { message: 'Too many attempts. Please try again later.' },
});

router.post('/register', authLimiter, registerRules, asyncHandler(register));
router.post('/login', authLimiter, loginRules, asyncHandler(login));

module.exports = router;
