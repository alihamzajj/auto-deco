import mongoose from "mongoose";
import { config } from "./config.js";
import { seedData } from "./seed.js";

const userSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  title: String,
  name: String,
  email: { type: String, required: true, unique: true },
  phone: String,
  role: String,
  password: { type: String, required: true },
  location: String,
  bio: String,
  avatar: String,
  createdAt: String,
  favorites: [{ type: String }], // Array of car IDs
  purchases: [{ type: String }] // Array of car IDs
});

export const User = mongoose.model("User", userSchema);

const carSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: String,
  model: String,
  condition: String,
  year: Number,
  mileage: Number,
  price: Number,
  color: String,
  engine: String,
  transmission: String,
  horsepower: Number,
  image: String,
  gallery: [String],
  seats: Number,
  postedAt: String,
  status: String,
  popularity: Number,
  views: Number,
  highlight: String,
  seller: {
    name: String,
    phone: String,
    location: String,
    verified: Boolean,
    avatar: String
  },
  ownerId: String,
  buyerId: String,
  purchaseDetails: Object
});

export const Car = mongoose.model("Car", carSchema);

export async function connectDB() {
  const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/jjmotors";
  await mongoose.connect(uri);
  console.log("Connected to MongoDB");

  const count = await User.countDocuments();
  if (count === 0) {
    console.log("Database is empty. Seeding initial data...");
    for (const u of seedData.users) {
      const favorites = seedData.favorites[u.id] || [];
      await new User({ ...u, favorites }).save();
    }
    for (const c of seedData.cars) {
      await new Car(c).save();
    }
    console.log("Seeding complete.");
  }
}
