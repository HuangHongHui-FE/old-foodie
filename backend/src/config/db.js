const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const mongoUri = process.env.MONGODB_URI || 'mongodb://localhost:27017/old-foodie';
    const conn = await mongoose.connect(mongoUri, {
      // mongoose 7+ defaults to these settings, so explicit options are often unnecessary but kept for compatibility if needed
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error: ${error.message}`);
    console.log('Running without database connection...');
    // process.exit(1); // Keep server running for other routes
  }
};

module.exports = connectDB;
