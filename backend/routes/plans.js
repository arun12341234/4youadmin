const express = require('express');
const Plan = require('../models/Plan');
const { protect } = require('../middleware/auth');

const router = express.Router();

// All routes are protected (require admin authentication)

// @route   GET /api/plans
// @desc    Get all plans
// @access  Private
router.get('/', protect, async (req, res) => {
    try {
        const plans = await Plan.find().sort({ price: 1 });
        res.json(plans);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// @route   GET /api/plans/:id
// @desc    Get plan by ID
// @access  Private
router.get('/:id', protect, async (req, res) => {
    try {
        const plan = await Plan.findById(req.params.id);

        if (!plan) {
            return res.status(404).json({ message: 'Plan not found' });
        }

        res.json(plan);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// @route   POST /api/plans
// @desc    Create new plan
// @access  Private
router.post('/', protect, async (req, res) => {
    try {
        const { name, price, speed, data_limit, commitment } = req.body;

        const plan = await Plan.create({
            name,
            price,
            speed,
            data_limit,
            commitment,
        });

        res.status(201).json(plan);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// @route   PUT /api/plans/:id
// @desc    Update plan
// @access  Private
router.put('/:id', protect, async (req, res) => {
    try {
        const plan = await Plan.findById(req.params.id);

        if (!plan) {
            return res.status(404).json({ message: 'Plan not found' });
        }

        // Update fields
        Object.keys(req.body).forEach(key => {
            if (req.body[key] !== undefined) {
                plan[key] = req.body[key];
            }
        });

        await plan.save();
        res.json(plan);
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

// @route   DELETE /api/plans/:id
// @desc    Delete plan
// @access  Private
router.delete('/:id', protect, async (req, res) => {
    try {
        const plan = await Plan.findById(req.params.id);

        if (!plan) {
            return res.status(404).json({ message: 'Plan not found' });
        }

        await Plan.findByIdAndDelete(req.params.id);
        res.json({ message: 'Plan deleted successfully' });
    } catch (error) {
        res.status(500).json({ message: 'Server error', error: error.message });
    }
});

module.exports = router;
