const mongoose = require('mongoose');

// Use environment variable or default local URI
const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/stranger_things';

const connectDB = async () => {
    try {
        await mongoose.connect(MONGO_URI);
        console.log('MongoDB Connected Successfully');
    } catch (err) {
        console.error('MongoDB Connection Failed:', err.message);
        // Retry logic or exit process? 
        // For simple setup, we'll log error. In production, might want to exit.
        process.exit(1);
    }
};

module.exports = connectDB;
