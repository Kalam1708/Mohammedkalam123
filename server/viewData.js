const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://abdulkalamm392_db_user:abdulkalam1234@cluster0.yusxvvc.mongodb.net/?appName=Cluster0&retryWrites=true&w=majority';

mongoose.set('strictQuery', false);

async function viewData() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('✅ Connected to MongoDB\n');

    // Get all collection names
    const collections = await mongoose.connection.db.listCollections().toArray();
    console.log('📦 Collections in database:', collections.map(c => c.name).join(', '), '\n');

    // Query Products
    const Product = mongoose.model('Product', new mongoose.Schema({
      productId: { type: Number, unique: true },
      name: { type: String, required: true },
      price: { type: Number, required: true },
      image: String,
      rating: Number,
      reviews: Number,
      description: String,
      stock: Number
    }, { timestamps: true }));

    const products = await Product.find().exec();
    console.log('📊 PRODUCTS:', products.length, 'items found\n');
    if (products.length > 0) {
      console.table(products);
    } else {
      console.log('No products found.');
    }

    // Show raw MongoDB data from all collections
    console.log('\n' + '='.repeat(50));
    for (const collection of collections) {
      if (collection.name !== 'system.indexes') {
        const data = await mongoose.connection.db.collection(collection.name).find({}).toArray();
        console.log(`\n📋 ${collection.name.toUpperCase()}: ${data.length} documents`);
        if (data.length > 0) {
          console.log(JSON.stringify(data, null, 2));
        }
      }
    }

    await mongoose.connection.close();
    console.log('\n✅ Connection closed');
  } catch (error) {
    console.error('❌ Error:', error.message);
    process.exit(1);
  }
}

viewData();
