import type { NextApiRequest, NextApiResponse } from "next";
import connectDB from "../../../lib/db";
import mongoose from "mongoose";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    // Connect to clientDB
    const clientDB = await connectDB(process.env.MONGODB_URI as string, "clientDB");

    // Define the Job model dynamically with clientId
    const Job = clientDB.models.Job || clientDB.model("Job", new mongoose.Schema({
      title: String,
      description: String,
      status: String,
      applications: [String], // Assuming application IDs or emails
      clientId: { type: String, required: true }, // 👈 Add clientId field
      createdAt: { type: Date, default: Date.now },
    }));

    const { title, description, status, clientId } = req.body;

    if (!title || !description || !clientId) {
      return res.status(400).json({ error: "Title, description and clientId are required" });
    }

    const newJob = new Job({
      title,
      description,
      status: status || "Open",
      clientId, // 👈 Save the clientId
    });

    await newJob.save();

    return res.status(201).json({
      message: "Job posted successfully",
      job: {
        _id: newJob._id,
        title: newJob.title,
        description: newJob.description,
        applications: newJob.applications,
        status: newJob.status,
        clientId: newJob.clientId,
        createdAt: newJob.createdAt,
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
