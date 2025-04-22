import type { NextApiRequest, NextApiResponse } from "next";
import bcrypt from "bcryptjs";
import connectDB from "../../../lib/db";
import mongoose from "mongoose";

// Function to generate STUDENTid like STU2025101
const generateStudentId = async (User: mongoose.Model<any>) => {
  const year = new Date().getFullYear();
  const count = await User.countDocuments();
  const serial = String(count + 1).padStart(3, "0");
  return `STU${year}${serial}`;
};

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    const uri = process.env.MONGODB_URI_USER;
    if (!uri) {
      throw new Error("Please provide a valid MongoDB URI for userDB");
    }

    const userDB = await connectDB(uri, "userDB");

    const User =
      userDB.models.User ||
      userDB.model(
        "User",
        new mongoose.Schema(
          {
            STUDENTid: { type: String, unique: true, required: true },
            name: { type: String, required: true },
            email: {
              type: String,
              required: true,
              unique: true,
              match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
            },
            password: { type: String, required: true, minlength: 6 },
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

    const STUDENTid = await generateStudentId(User);
    if (!STUDENTid) {
      return res.status(500).json({ error: "Failed to generate unique student ID" });
    }

    const newUser = new User({ STUDENTid, name, email, password: hashedPassword });
    await newUser.save();

    return res.status(201).json({ message: "User registered successfully", STUDENTid });
  } catch (error: any) {
    console.error("Registration error:", error);
    return res.status(500).json({ error: error.message });
  }
}
