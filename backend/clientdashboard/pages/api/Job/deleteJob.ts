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

    // Define Job model with clientId
    const Job =
      clientDB.models.Job ||
      clientDB.model(
        "Job",
        new mongoose.Schema({
          title: String,
          description: String,
          status: String,
          applications: [String],
          clientId: String, // Include clientId
        })
      );

    const { id, clientId } = req.body;

    if (!id || !clientId) {
      return res.status(400).json({ error: "Job ID and clientId are required" });
    }

    // Delete only if job belongs to the given clientId
    const job = await Job.findOneAndDelete({ _id: id, clientId });

    if (!job) {
      return res.status(404).json({ error: "Job not found or unauthorized access" });
    }

    return res.status(200).json({ message: "Job deleted successfully" });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
}
