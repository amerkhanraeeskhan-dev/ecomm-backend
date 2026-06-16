const express = require('express');
const router = express.Fragment || express.Router();
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Admin = require('../models/Admin');

// POST: Admin Login
router.post('/login', async (req, res) => {
  try {
    const { username, password } = req.body;
    const admin = await Admin.findOne({ username });
    
    if (!admin) return res.status(400).json({ message: 'Invalid credentials' });

    const isMatch = await bcrypt.compare(password, admin.password);
    if (!isMatch) return res.status(400).json({ message: 'Invalid credentials' });

    const token = jwt.sign({ id: admin._id }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.json({ token, username: admin.username });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// TEMPORARY ROUTE: Run this ONCE via Postman to create the first admin user, then delete it!
router.post('/setup', async (req, res) => {
  try {
    const hashedPassword = await bcrypt.hash('admin123', 10); // Change 'admin123' to his desired password
    const newAdmin = new Admin({ username: 'admin', password: hashedPassword });
    await newAdmin.save();
    res.json({ message: 'Admin user created successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;