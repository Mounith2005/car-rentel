import mongoose from "mongoose";

// Directly put your MongoDB Atlas connection string here
const uri = "mongodb+srv://adminuser:mounith2005@cluster0.fw7hr1z.mongodb.net/car_rental";

let conn = null;

async function connect() {
  if (conn) return conn;
  conn = await mongoose.connect(uri);
  return conn;
}

export default async function handler(req, res) {
  try {
    await connect();
    res.status(200).json({ message: "✅ MongoDB Atlas connected via Vercel!" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "❌ MongoDB connection failed", error });
  }
}
