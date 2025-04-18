import type { NextApiRequest, NextApiResponse } from "next";
import { connectDB } from "../../../lib/db";
import mongoose from "mongoose";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const userDB = await connectDB(process.env.USER_DB_URI as string, "userDB");

    const User = userDB.model("User", new mongoose.Schema({
      name: String,
      email: String,
      contact: String,
      createdAt: Date,
    }, { collection: "users" }));

    const users = await User.find({});

    res.status(200).json({ success: true, users });
  } catch (error) {
    console.error("Error fetching user details:", error);
    res.status(500).json({ success: false, message: "Error fetching user details" });
  }
}

