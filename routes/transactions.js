const express = require('express');
const router = express.Router();
const {
    getTransactions,
    getTransactionSummary,
    createTransaction,
    updateTransaction,
    deleteTransaction
} = require('../controllers/transactionController');

const { protect, authorize } = require('../middleware/auth');

router.use(protect); // Protect all transaction routes

router.route('/')
    .get(authorize('Viewer', 'Analyst', 'Admin'), getTransactions)
    .post(authorize('Analyst', 'Admin'), createTransaction);

router.route('/summary')
    .get(authorize('Viewer', 'Analyst', 'Admin'), getTransactionSummary);

router.route('/:id')
    .put(authorize('Admin'), updateTransaction)
    .delete(authorize('Admin'), deleteTransaction);

module.exports = router;
