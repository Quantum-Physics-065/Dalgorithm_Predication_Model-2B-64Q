const express = require('express');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const mongoose = require('mongoose');
const User = require('../models/User');
const memoryStore = require('../data/memoryStore');
const { protect, JWT_SECRET } = require('../middleware/auth');

const router = express.Router();

function signToken(userId) {
  return jwt.sign({ id: userId }, JWT_SECRET, { expiresIn: '7d' });
}

function isDbReady() {
  return mongoose.connection.readyState === 1;
}

// POST /api/auth/register
router.post('/register', async (req, res) => {
  try {
    const { name, email, password, dietPreference } = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({ message: 'Name, email, and password are required.' });
    }
    if (password.length < 6) {
      return res.status(400).json({ message: 'Password must be at least 6 characters.' });
    }

    const lowerEmail = email.toLowerCase();

    if (isDbReady()) {
      const existing = await User.findOne({ email: lowerEmail });
      if (existing) {
        return res.status(409).json({ message: 'An account with this email already exists.' });
      }
      const user = await User.create({
        name,
        email: lowerEmail,
        password,
        dietPreference: dietPreference || 'All',
      });
      const token = signToken(user._id);
      return res.status(201).json({
        token,
        user: { id: user._id, name: user.name, email: user.email, dietPreference: user.dietPreference },
      });
    }

    // Serverless in-memory fallback
    if (memoryStore.users.some((u) => u.email === lowerEmail)) {
      return res.status(409).json({ message: 'An account with this email already exists.' });
    }
    const hashedPassword = await bcrypt.hash(password, 10);
    const newUser = {
      _id: `u_${Date.now()}`,
      name,
      email: lowerEmail,
      password: hashedPassword,
      dietPreference: dietPreference || 'All',
    };
    memoryStore.users.push(newUser);
    const token = signToken(newUser._id);
    return res.status(201).json({
      token,
      user: { id: newUser._id, name: newUser.name, email: newUser.email, dietPreference: newUser.dietPreference },
    });
  } catch (err) {
    res.status(500).json({ message: 'Registration failed.', error: err.message });
  }
});

// POST /api/auth/login
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' });
    }

    const lowerEmail = email.toLowerCase();

    if (isDbReady()) {
      const user = await User.findOne({ email: lowerEmail });
      if (!user || !(await user.comparePassword(password))) {
        return res.status(401).json({ message: 'Invalid email or password.' });
      }
      const token = signToken(user._id);
      return res.json({
        token,
        user: { id: user._id, name: user.name, email: user.email, dietPreference: user.dietPreference },
      });
    }

    const user = memoryStore.users.find((u) => u.email === lowerEmail);
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid email or password.' });
    }
    const token = signToken(user._id);
    return res.json({
      token,
      user: { id: user._id, name: user.name, email: user.email, dietPreference: user.dietPreference },
    });
  } catch (err) {
    res.status(500).json({ message: 'Login failed.', error: err.message });
  }
});

// GET /api/auth/me
router.get('/me', protect, async (req, res) => {
  res.json({
    user: {
      id: req.user._id,
      name: req.user.name,
      email: req.user.email,
      dietPreference: req.user.dietPreference,
    },
  });
});

module.exports = router;
