const mongoose = require('mongoose');
const env = require('./env');

let mongoServer;

const connectDB = async () => {
  try {
    let uri = env.mongoUri;

    // If no real URI provided, use in-memory for development
    if (!uri || uri.includes('127.0.0.1')) {
      const { MongoMemoryServer } = require('mongodb-memory-server');
      mongoServer = await MongoMemoryServer.create();
      uri = mongoServer.getUri();
      console.log(`⚡ Using In-Memory MongoDB: ${uri}`);
    }

    await mongoose.connect(uri, {
      dbName: 'performiq',
    });
    console.log(`✅ MongoDB Connected: ${uri.split('@')[1] || uri}`);

    // Only seed if database is empty
    const User = require('../models/User.model');
    const userCount = await User.countDocuments();
    if (userCount === 0) {
      console.log('📦 Empty database detected — running seed...');
      const seed = require('../seed');
      await seed();
    } else {
      console.log(`📊 Database has ${userCount} users — skipping seed.`);
    }
  } catch (error) {
    console.error('❌ MongoDB connection error:', error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
