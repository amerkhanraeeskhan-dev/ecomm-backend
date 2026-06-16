const express = require('express');
const router = express.Router();
const Lead = require('../models/Lead');
const auth = require('../middleware/auth');

// POST: Customer submits a buy request (Public)
router.post('/', async (req, res) => {
  try {
    const newLead = new Lead(req.body);
    await newLead.save();
    res.status(201).json({ message: 'Success! The team will get in touch with you quickly.' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// GET: Admin views all leads (Protected)
router.get('/', auth, async (req, res) => {
  try {
    // .populate() pulls in the actual product details based on the productId
    const leads = await Lead.find().populate('productId').sort({ createdAt: -1 });
    res.json(leads);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

module.exports = router;