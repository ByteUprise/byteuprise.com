import type { NextApiRequest, NextApiResponse } from "next";
import connectDB from "../../../lib/db";
import mongoose from "mongoose";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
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
          clientId: String,
        })
      );

    const { clientId } = req.query;

    if (!clientId || typeof clientId !== "string") {
      return res.status(400).json({ error: "clientId is required" });
    }

    // Fetch jobs for the specific clientId
    const jobs = await Job.find({ clientId });

    return res.status(200).json({ jobs });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
}
