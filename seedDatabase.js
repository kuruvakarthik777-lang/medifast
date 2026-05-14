import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { medicines, categories } from './src/data/dummyData.js';

dotenv.config();

const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  console.error("❌ ERROR: MONGO_URI not found in .env file.");
  process.exit(1);
}

// Define the Schema for Medicines
const medicineSchema = new mongoose.Schema({
  id: Number,
  name: String,
  category: String,
  price: Number,
  strikePrice: Number,
  image: String,
  isEmergency: Boolean,
  rating: Number,
  reviews: Number,
  tenMin: Boolean,
  description: String,
});

// Define the Schema for Categories
const categorySchema = new mongoose.Schema({
  name: String
});

const Medicine = mongoose.model('Medicine', medicineSchema);
const Category = mongoose.model('Category', categorySchema);

async function seedDatabase() {
  try {
    console.log("⏳ Connecting to MongoDB...");
    await mongoose.connect(MONGO_URI);
    console.log("✅ Connected successfully!");

    console.log("🗑️ Clearing any existing data...");
    await Medicine.deleteMany({});
    await Category.deleteMany({});

    console.log(`🌱 Inserting ${categories.length} categories...`);
    const catDocs = categories.map(name => ({ name }));
    await Category.insertMany(catDocs);

    console.log(`🌱 Inserting ${medicines.length} medicines...`);
    await Medicine.insertMany(medicines);

    console.log("🎉 Database successfully created and populated with data!");
  } catch (error) {
    console.error("❌ Error creating database:", error);
  } finally {
    mongoose.connection.close();
    process.exit(0);
  }
}

seedDatabase();
