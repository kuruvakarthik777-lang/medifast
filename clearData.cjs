const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

async function clear() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/medifast');
    console.log('Connected to MongoDB for data wipe...');

    // Clear main collections
    const collections = ['orders', 'medicines', 'users', 'doctors', 'labtests'];
    
    for (const collName of collections) {
      try {
        await mongoose.connection.collection(collName).deleteMany({});
        console.log(`Cleared collection: ${collName}`);
      } catch (e) {
        console.log(`Note: Collection ${collName} not found or already empty.`);
      }
    }

    console.log('System Wipe Complete. Your environment is now fresh and empty.');
    process.exit();
  } catch (err) {
    console.error('Wipe failed:', err);
    process.exit(1);
  }
}

clear();
