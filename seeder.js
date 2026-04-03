const fs = require('fs');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load env vars
dotenv.config();

// Load models
const User = require('./models/User');
const Transaction = require('./models/Transaction');

// Connect to DB
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/zorvyn_finance');

// Sample Data
const users = [
    {
        name: 'Admin User',
        email: 'admin@zorvyn.com',
        password: 'password123',
        role: 'Admin',
        status: 'Active'
    },
    {
        name: 'Analyst User',
        email: 'analyst@zorvyn.com',
        password: 'password123',
        role: 'Analyst',
        status: 'Active'
    },
    {
        name: 'Viewer User',
        email: 'viewer@zorvyn.com',
        password: 'password123',
        role: 'Viewer',
        status: 'Active'
    }
];

const categories = ['Food', 'Salary', 'Rent', 'Investment', 'Entertainment', 'Groceries', 'Utilities'];

const transactions = [];
for (let i = 0; i < 20; i++) {
    const isIncome = Math.random() > 0.5;
    transactions.push({
        amount: Math.floor(Math.random() * 5000) + 100,
        type: isIncome ? 'Income' : 'Expense',
        category: categories[Math.floor(Math.random() * categories.length)],
        description: `Sample ${isIncome ? 'Income' : 'Expense'} Transaction ${i + 1}`,
        date: new Date(Date.now() - Math.floor(Math.random() * 30 * 24 * 60 * 60 * 1000))
    });
}

// Import into DB
const importData = async () => {
    try {
        await User.deleteMany();
        await Transaction.deleteMany();

        const createdUsers = await User.create(users);
        const adminId = createdUsers[0]._id;

        // Assign userId to transactions
        const finalTransactions = transactions.map(t => ({ ...t, userId: adminId }));
        await Transaction.create(finalTransactions);

        console.log('Data Imported...');
        process.exit();
    } catch (err) {
        console.error(err);
    }
};

// Delete data
const deleteData = async () => {
    try {
        await User.deleteMany();
        await Transaction.deleteMany();
        console.log('Data Destroyed...');
        process.exit();
    } catch (err) {
        console.error(err);
    }
};

if (process.argv[2] === '-i') {
    importData();
} else if (process.argv[2] === '-d') {
    deleteData();
}
