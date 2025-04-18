import type { NextApiRequest, NextApiResponse } from "next";
import { connectDB } from "../../../lib/db";
import mongoose from "mongoose";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    const userDB = await connectDB(process.env.USER_DB_URI as string, "userDB");

    const User = userDB.model("User", new mongoose.Schema({
      name: String,
      email: String,
    }, { collection: "users" }));

    const totalUsers = await User.countDocuments();
    

    res.status(200).json({ success: true, totalUsers });
  } catch (error) {
    console.error("Error fetching total users:", error);
    res.status(500).json({ success: false, message: "Error fetching total users" });
  }
}
