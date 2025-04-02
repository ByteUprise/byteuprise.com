import type { NextApiRequest, NextApiResponse } from "next";
import connectDB from "../../../lib/db";
import mongoose from "mongoose";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "DELETE") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    // Connect to clientDB
    const clientDB = await connectDB(process.env.MONGODB_URI as string, "clientDB");

// Define the Job model dynamically
const Job = clientDB.models.Job || clientDB.model("Job", new mongoose.Schema({
    title: String,
    description: String,
    status: String,
    applications: [String], // Assuming applications are stored as an array of strings
}));

    const { id } = req.body;

    if (!id) {
      return res.status(400).json({ error: "Job ID is required" });
    }

    const job = await Job.findByIdAndDelete(id);

    if (!job) {
      return res.status(404).json({ error: "Job not found" });
    }

    return res.status(200).json({ message: "Job deleted successfully" });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
}
