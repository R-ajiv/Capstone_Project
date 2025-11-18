const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();
const mongodb_uri = process.env.MONGODB_URI;
const db_name = process.env.DB_NAME;

exports.connectDB = async () => {
    try {
        await mongoose.connect(mongodb_uri, {
            dbName: db_name,
        });
        console.log('MongoDB connection successful');
    } catch (err) {
        console.error('MongoDB connection error:', err);
    }
};
