import type { NextApiRequest, NextApiResponse } from "next";
import { connectDB } from "../../../lib/db";
import mongoose from "mongoose";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    // Use your helper to connect to the "clientDB" from db.ts
    const clientDB = await connectDB("clientDB");

    // Define the User schema (adjust if your actual schema is different)
    const User = clientDB.model("User", new mongoose.Schema(
      {
        name: String,
        email: String,
        contact: String,
        company: String,
        createdAt: { type: Date, default: Date.now },
      },
      { collection: "users" }
    ));

    // Fetch all client records
    const clients = await User.find({});

    res.status(200).json({ success: true, clients });
  } catch (error) {
    console.error("Error fetching client details:", error);
    res.status(500).json({ success: false, message: "Error fetching client details" });
  }
}