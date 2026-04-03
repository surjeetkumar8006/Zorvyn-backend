const express = require('express');
const dotenv = require('dotenv');
const morgan = require('morgan');
const cors = require('cors');
const connectDB = require('./config/db');
const errorHandler = require('./middleware/error');

// Load env vars
dotenv.config();

// Connect to database
connectDB();

// Route files
const auth = require('./routes/auth');
const transactions = require('./routes/transactions');
const admin = require('./routes/admin');

const app = express();

// Body parser
app.use(express.json());

// Enable CORS
app.use(cors());

// Dev logging middleware
if (process.env.NODE_ENV === 'development') {
    app.use(morgan('dev'));
}

// Root Route - To avoid 404 on home
app.get('/', (req, res) => {
    res.json({
        success: true,
        message: 'Welcome to Zorvyn Finance Data Processing Backend API',
        version: '1.0.0',
        author: 'Surjeet Kumar'
    });
});

// Mount routers - Simplified paths
app.use('/api/auth', auth);
app.use('/api/transactions', transactions);
app.use('/api/admin', admin);

// Error handler
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});

// Handle unhandled promise rejections
process.on('unhandledRejection', (err, promise) => {
    console.log(`Error: ${err.message}`);
    process.exit(1);
});
