import type { NextApiRequest, NextApiResponse } from "next";
import connectDB from "../../../lib/db";
import mongoose from "mongoose";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    // Connect to clientDB
    const clientDB = await connectDB(process.env.CLIENT_DB_URI as string, "clientDB");

    // Define the User model (replace with your actual User schema if different)
    const User = clientDB.model("User", new mongoose.Schema({
      name: String,
      email: String,
      // Add other fields if needed
    }, { collection: "users" }));

    // Count total users
    const totalClients = await User.countDocuments();

    // Return the count
    res.status(200).json({ success: true, totalClients });
  } catch (error) {
    console.error("Error fetching total clients:", error);
    res.status(500).json({ success: false, message: "Error fetching total clients" });
  }
}
