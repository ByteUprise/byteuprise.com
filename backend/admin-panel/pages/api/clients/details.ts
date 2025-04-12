import type { NextApiRequest, NextApiResponse } from "next";
import { connectDB } from "../../../lib/db";
import mongoose from "mongoose";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    // Connect to clientDB
    const clientDB = await connectDB(process.env.CLIENT_DB_URI as string, "clientDB");

    // Define the User model (adjust schema if needed)
    const User = clientDB.model("User", new mongoose.Schema({
      name: String,
      email: String,
      contact: String,
      company: String,
      createdAt: Date,
    }, { collection: "users" }));

    // Fetch all client details
    const clients = await User.find({});

    res.status(200).json({ success: true, clients });
  } catch (error) {
    console.error("Error fetching client details:", error);
    res.status(500).json({ success: false, message: "Error fetching client details" });
  }
}
