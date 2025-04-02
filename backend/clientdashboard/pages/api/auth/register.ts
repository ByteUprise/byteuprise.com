import type { NextApiRequest, NextApiResponse } from "next";
import bcrypt from "bcryptjs";
import connectDB from "../../../lib/db";
import mongoose from "mongoose";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    // Connect to clientDB
    const clientDB = await connectDB(process.env.MONGODB_URI as string, "clientDB");

    // Define the User model
    const User = clientDB.model("User", new mongoose.Schema({
      clientId: String,
      name: String,
      email: String,
      password: String,
    }));

    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: "Name, email, and password are required" });
    }

    // Check if the user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "User already exists" });
    }

    // Hash the password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create a new user
    const newUser = new User({ name, email, password: hashedPassword });

    // Save the user to the database
    await newUser.save();

    return res.status(201).json({ message: "User registered successfully", clientId: newUser.clientId });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
}
