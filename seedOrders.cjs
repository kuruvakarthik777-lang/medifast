const mongoose = require('mongoose');
const dotenv = require('dotenv');
dotenv.config();

// Define a simple Order schema for seeding
const OrderSchema = new mongoose.Schema({
  userId: String,
  items: Array,
  totalAmount: Number,
  status: { type: String, default: 'Pending' },
  address: String,
  createdAt: { type: Date, default: Date.now }
});

const Order = mongoose.models.Order || mongoose.model('Order', OrderSchema);

const MOCK_DATA = [
  {
    userId: 'Customer_001',
    items: ['Paracetamol 500mg', 'Cough Syrup'],
    totalAmount: 450,
    status: 'Pending',
    address: '12, Rose Villa, Sector 4, Mumbai'
  },
  {
    userId: 'Customer_002',
    items: ['Dolo 650', 'Vitamin C'],
    totalAmount: 280,
    status: 'Processing',
    address: 'A-45, Sunshine Apartments, Delhi'
  },
  {
    userId: 'Customer_003',
    items: ['Insulin Pen', 'Test Strips'],
    totalAmount: 1250,
    status: 'Pending',
    address: 'Plot 78, Green Meadows, Pune'
  },
  {
    userId: 'Customer_004',
    items: ['Azithromycin', 'ORS'],
    totalAmount: 320,
    status: 'Delivered',
    address: 'Flat 202, Sky Tower, Bangalore'
  },
  {
    userId: 'Customer_005',
    items: ['Metformin', 'B-Complex'],
    totalAmount: 590,
    status: 'Pending',
    address: '15, Heritage Street, Hyderabad'
  }
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/medifast');
    console.log('Connected to MongoDB...');
    
    await Order.insertMany(MOCK_DATA);
    console.log('Successfully seeded 5 delivery orders!');
    
    process.exit();
  } catch (err) {
    console.error('Seeding failed:', err);
    process.exit(1);
  }
}

seed();
