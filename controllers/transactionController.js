const ErrorResponse = require('../utils/errorResponse');
const asyncHandler = require('../middleware/async');
const Transaction = require('../models/Transaction');

// @desc    Get all transactions
// @route   GET /api/transactions
// @access  Public (Role Based internally)
exports.getTransactions = asyncHandler(async (req, res, next) => {
  let query;

  // Filter based on specific fields (Type, Category, DateRange)
  const reqQuery = { ...req.query };
  const removeFields = ['select', 'sort', 'page', 'limit'];
  removeFields.forEach(param => delete reqQuery[param]);

  let queryStr = JSON.stringify(reqQuery);
  queryStr = queryStr.replace(/\b(gt|gte|lt|lte|in)\b/g, match => `$${match}`);

  query = Transaction.find(JSON.parse(queryStr));

  // Sort
  if (req.query.sort) {
    const sortBy = req.query.sort.split(',').join(' ');
    query = query.sort(sortBy);
  } else {
    query = query.sort('-date');
  }

  const transactions = await query;

  res.status(200).json({
    success: true,
    count: transactions.length,
    data: transactions
  });
});

// @desc    Get dashboard summary (Required for Assignment #3)
// @route   GET /api/transactions/summary
// @access  Public
exports.getTransactionSummary = asyncHandler(async (req, res, next) => {
  const transactions = await Transaction.find();

  const totalIncome = transactions
    .filter(t => t.type === 'Income')
    .reduce((acc, t) => acc + t.amount, 0);

  const totalExpenses = transactions
    .filter(t => t.type === 'Expense')
    .reduce((acc, t) => acc + t.amount, 0);

  // Group by Category
  const categoryTotals = {};
  transactions.forEach(t => {
    if (t.type === 'Expense') {
      categoryTotals[t.category] = (categoryTotals[t.category] || 0) + t.amount;
    }
  });

  // Calculate Monthly Trend (Last 6 months)
  const monthlyTrends = {};
  transactions.forEach(t => {
    const date = new Date(t.date);
    const month = date.toLocaleString('default', { month: 'short' });
    if (!monthlyTrends[month]) monthlyTrends[month] = { month, income: 0, expense: 0 };
    if (t.type === 'Income') monthlyTrends[month].income += t.amount;
    else monthlyTrends[month].expense += t.amount;
  });

  res.status(200).json({
    success: true,
    data: {
      balance: totalIncome - totalExpenses,
      income: totalIncome,
      expenses: totalExpenses,
      categoryWise: categoryTotals,
      trends: Object.values(monthlyTrends)
    }
  });
});

// @desc    Create new transaction
// @route   POST /api/transactions
// @access  Admin
exports.createTransaction = asyncHandler(async (req, res, next) => {
  const transaction = await Transaction.create(req.body);

  res.status(201).json({
    success: true,
    data: transaction
  });
});

// @desc    Update transaction
// @route   PUT /api/transactions/:id
// @access  Admin
exports.updateTransaction = asyncHandler(async (req, res, next) => {
  let transaction = await Transaction.findById(req.params.id);

  if (!transaction) {
    return next(new ErrorResponse(`Transaction not found with id of ${req.params.id}`, 404));
  }

  transaction = await Transaction.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true
  });

  res.status(200).json({
    success: true,
    data: transaction
  });
});

// @desc    Delete transaction
// @route   DELETE /api/transactions/:id
// @access  Admin
exports.deleteTransaction = asyncHandler(async (req, res, next) => {
  const transaction = await Transaction.findById(req.params.id);

  if (!transaction) {
    return next(new ErrorResponse(`Transaction not found with id of ${req.params.id}`, 404));
  }

  await transaction.remove();

  res.status(200).json({
    success: true,
    data: {}
  });
});
