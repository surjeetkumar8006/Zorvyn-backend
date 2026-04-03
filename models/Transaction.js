const mongoose = require('mongoose');

const transactionSchema = new mongoose.Schema({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User',
        required: true
    },
    amount: {
        type: Number,
        required: [true, 'Please add an amount']
    },
    type: {
        type: String,
        enum: ['Income', 'Expense'],
        required: [true, 'Please add a transaction type']
    },
    category: {
        type: String,
        required: [true, 'Please add a category']
    },
    date: {
        type: Date,
        default: Date.now
    },
    description: {
        type: String,
        maxlength: [500, 'Description can not be more than 500 characters']
    },
    notes: {
        type: String,
        maxlength: [1000, 'Notes can not be more than 1000 characters']
    },
    isDeleted: {
        type: Boolean,
        default: false
    }
}, { timestamps: true });

// Filter out soft deleted records by default
transactionSchema.pre(/^find/, function(next) {
  this.find({ isDeleted: { $ne: true } });
  next();
});

module.exports = mongoose.model('Transaction', transactionSchema);
