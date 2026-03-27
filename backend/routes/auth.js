const express = require('express');
const router = express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Register
router.post('/register', async (req, res) => {
    const { username, password, zalo } = req.body;
    try {
        let user = await User.findOne({ username });
        if (user) return res.status(400).json({ message: 'User already exists' });

        const hashedPassword = await bcrypt.hash(password, 10);
        user = new User({ username, password: hashedPassword, zalo });
        await user.save();

        const token = jwt.sign({ id: user._id, username: user.username }, 'supersecretkey_bracshop', { expiresIn: '7d' });
        res.status(201).json({ token, user: { id: user._id, username, zalo } });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

const auth = require('../middleware/auth');

// Login
router.post('/login', async (req, res) => {
    const { username, password } = req.body;
    try {
        const user = await User.findOne({ username });
        if (!user) return res.status(400).json({ message: 'User not found' });

        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

        const token = jwt.sign({ id: user._id, username: user.username }, 'supersecretkey_bracshop', { expiresIn: '7d' });
        res.json({ token, user: { id: user._id, username: user.username, zalo: user.zalo } });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

// Update Zalo
router.put('/update-zalo', auth, async (req, res) => {
    try {
        const { zalo } = req.body;
        const user = await User.findByIdAndUpdate(req.user.id, { zalo }, { new: true });
        res.json({ user: { id: user._id, username: user.username, zalo: user.zalo } });
    } catch (err) {
        res.status(500).json({ message: err.message });
    }
});

module.exports = router;
