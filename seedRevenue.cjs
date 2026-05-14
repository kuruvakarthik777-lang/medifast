const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('Connected to MongoDB...');

    // Define Order model locally
    const Order = mongoose.models.Order || mongoose.model('Order', new mongoose.Schema({
      userId: String,
      totalAmount: Number,
      status: String,
      createdAt: { type: Date, default: Date.now }
    }));

    // Add 15 delivered orders over the last 15 days
    const orders = [];
    for (let i = 0; i < 15; i++) {
      orders.push({
        userId: `Partner_User_${Math.floor(Math.random() * 100)}`,
        totalAmount: Math.floor(Math.random() * 500 + 150),
        status: 'Delivered',
        createdAt: new Date(Date.now() - (i * 24 * 60 * 60 * 1000))
      });
    }

    await Order.insertMany(orders);
    console.log('Successfully seeded revenue data points.');
    process.exit();
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
}

seed();
