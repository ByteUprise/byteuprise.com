import type { NextApiRequest, NextApiResponse } from "next";
import bcrypt from "bcryptjs";
import connectDB from "../../../lib/db";
import mongoose from "mongoose";

// Function to generate clientId like CLI2025101
const generateClientId = async (User: mongoose.Model<any>) => {
  const year = new Date().getFullYear();
  const count = await User.countDocuments();
  const serial = String(count + 1).padStart(3, "0");
  return `CLI${year}${serial}`;
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    const clientDB = await connectDB(process.env.MONGODB_URI as string, "clientDB");

    const User =
      clientDB.models.User ||
      clientDB.model(
        "User",
        new mongoose.Schema(
          {
            clientId: String,
            name: String,
            email: String,
            password: String,
          },
          { collection: "users" }
        )
      );

    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({ error: "Name, email, and password are required" });
    }

    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ error: "User already exists" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const clientId = await generateClientId(User);

    const newUser = new User({ clientId, name, email, password: hashedPassword });
    await newUser.save();

    return res.status(201).json({ message: "User registered successfully", clientId });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
}
