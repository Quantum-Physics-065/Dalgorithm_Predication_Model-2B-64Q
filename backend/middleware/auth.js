const jwt = require('jsonwebtoken');
const mongoose = require('mongoose');
const User = require('../models/User');
const memoryStore = require('../data/memoryStore');

const JWT_SECRET = process.env.JWT_SECRET || 'indian_menu_ml_super_secret_key_2026';

async function protect(req, res, next) {
  const authHeader = req.headers.authorization;
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return res.status(401).json({
      message: 'Account required. Please sign in or create an account to modify the menu.',
    });
  }

  const token = authHeader.split(' ')[1];
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    if (mongoose.connection.readyState === 1) {
      const user = await User.findById(decoded.id).select('-password');
      if (!user) {
        return res.status(401).json({ message: 'User account not found.' });
      }
      req.user = user;
    } else {
      const user = memoryStore.users.find((u) => String(u._id) === String(decoded.id));
      if (!user) {
        return res.status(401).json({ message: 'User account not found.' });
      }
      req.user = { _id: user._id, name: user.name, email: user.email, dietPreference: user.dietPreference };
    }
    next();
  } catch (err) {
    return res.status(401).json({ message: 'Invalid or expired session token. Please log in again.' });
  }
}

module.exports = { protect, JWT_SECRET };
