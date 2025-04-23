// pages/api/clients/total.ts

import type { NextApiRequest, NextApiResponse } from "next";
import mongoose from "mongoose";
import { connectDB, getConnection } from "../../../lib/db";

// Define schema outside the handler to avoid re-defining on each call
const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  // Add other fields if needed
}, { collection: "users" });

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    res.setHeader("Allow", ["GET"]);
    return res.status(405).json({ success: false, message: `Method ${req.method} Not Allowed` });
  }

  try {
    // Connect to the clientDB (maps to clientdashboard database)
    await connectDB("clientDB");
    const connection = getConnection("clientDB");

    // Define the User model for the users collection in clientdashboard.test
    const User = connection.model("User", userSchema, "users");

    // Count total users
    const totalClients = await User.countDocuments();

    return res.status(200).json({ success: true, totalClients });
  } catch (error) {
    console.error("Error fetching total clients:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching total clients",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
}