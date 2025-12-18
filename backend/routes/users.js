const express = require('express');
const User = require('../models/User');
const { protect } = require('../middleware/auth');

const router = express.Router();

// All routes are protected (require admin authentication)

// @route   GET /api/users
// @desc    Get all users
// @access  Private
router.get('/', protect, async (req, res) => {
    try {
        const users = await User.find().populate('broadband_plan_id').sort({ createdAt: -1 });
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// @route   GET /api/users/:id
// @desc    Get user by ID
// @access  Private
router.get('/:id', protect, async (req, res) => {
    try {
        const user = await User.findById(req.params.id).populate('broadband_plan_id');

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        res.json(user);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// @route   POST /api/users
// @desc    Create new user
// @access  Private
router.post('/', protect, async (req, res) => {
    try {
        const {
            cs_id,
            name,
            phone,
            email,
            user_password,
            address,
            document_url,
            status,
            broadband_plan_id,
            payment_status,
            payment_due_date,
            oldPendingAmount,
        } = req.body;

        // Check if CS ID already exists
        const existingUser = await User.findOne({ cs_id });
        if (existingUser) {
            return res.status(400).json({ message: 'CS ID already exists' });
        }

        const user = await User.create({
            cs_id,
            name,
            phone,
            email,
            user_password,
            address,
            document_url: document_url || null,
            status: status || 'Active',
            broadband_plan_id,
            payment_status: payment_status || 'Pending',
            payment_due_date: payment_due_date || undefined,
            oldPendingAmount: oldPendingAmount || 0,
        });

        const populatedUser = await User.findById(user._id).populate('broadband_plan_id');
        res.status(201).json(populatedUser);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// @route   PUT /api/users/:id
// @desc    Update user
// @access  Private
router.put('/:id', protect, async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        // Update fields
        Object.keys(req.body).forEach(key => {
            if (req.body[key] !== undefined) {
                user[key] = req.body[key];
            }
        });

        await user.save();

        const updatedUser = await User.findById(user._id).populate('broadband_plan_id');
        res.json(updatedUser);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// @route   DELETE /api/users/:id
// @desc    Delete user
// @access  Private
router.delete('/:id', protect, async (req, res) => {
    try {
        const user = await User.findById(req.params.id);

        if (!user) {
            return res.status(404).json({ message: 'User not found' });
        }

        await User.findByIdAndDelete(req.params.id);
        res.json({ message: 'User deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;
