const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://abdulkalamm392_db_user:abdulkalam1234@cluster0.yusxvvc.mongodb.net/?appName=Cluster0&retryWrites=true&w=majority';

mongoose.set('strictQuery', false);

mongoose.connect(MONGODB_URI, {
  // Mongoose v7 no longer needs useNewUrlParser / useUnifiedTopology options,
  // but providing options object is harmless for compatibility.
})
  .then(() => console.log('MongoDB connected:', MONGODB_URI))
  .catch(err => console.error('MongoDB connection error:', err));

module.exports = mongoose;
