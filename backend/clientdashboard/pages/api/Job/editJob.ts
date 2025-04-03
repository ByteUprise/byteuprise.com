import type { NextApiRequest, NextApiResponse } from "next";
import connectDB from "../../../lib/db";
import mongoose from "mongoose";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "PUT") {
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

    const { id, title, description, status } = req.body;

    if (!id) {
      return res.status(400).json({ error: "Job ID is required" });
    }

    const job = await Job.findByIdAndUpdate(
      id,
      { title, description, status },
      { new: true }
    );

    if (!job) {
      return res.status(404).json({ error: "Job not found" });
    }

    return res.status(200).json({
      message: "Job updated successfully",
      job: {
        _id: job._id,
        title: job.title,
        description: job.description,
        applications: job.applications,
        status: job.status,
        actions: {
          edit: `/Job/editJob`,
          delete: `/Job/deleteJob`,
        },
      },
    });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
}
