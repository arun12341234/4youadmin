const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
    cs_id: {
        type: String,
        required: true,
        unique: true,
        trim: true,
    },
    name: {
        type: String,
        required: true,
        trim: true,
    },
    phone: {
        type: String,
        required: true,
        trim: true,
    },
    email: {
        type: String,
        required: true,
        lowercase: true,
        trim: true,
    },
    user_password: {
        type: String,
        required: true,
    },
    address: {
        type: String,
        required: true,
    },
    document_url: {
        type: String,
        default: null,
    },
    status: {
        type: String,
        enum: ['Active', 'Suspended', 'Churned'],
        default: 'Active',
    },
    broadband_plan_id: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Plan',
        required: true,
    },
    payment_status: {
        type: String,
        enum: ['Pending', 'Verified - API', 'Verified - Manual'],
        default: 'Pending',
    },
    payment_due_date: {
        type: String,
        default: function() {
            const date = new Date();
            date.setDate(date.getDate() + 15);
            return date.toISOString().split('T')[0];
        },
    },
    oldPendingAmount: {
        type: Number,
        default: 0,
    },
}, {
    timestamps: true,
});

module.exports = mongoose.model('User', userSchema);
