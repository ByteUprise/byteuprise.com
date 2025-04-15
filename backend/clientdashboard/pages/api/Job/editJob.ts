import type { NextApiRequest, NextApiResponse } from "next";
import connectDB from "../../../lib/db";
import mongoose from "mongoose";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "PUT") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    const clientDB = await connectDB(process.env.MONGODB_URI as string, "clientDB");

    // Job schema with clientId
    const Job =
      clientDB.models.Job ||
      clientDB.model(
        "Job",
        new mongoose.Schema({
          title: String,
          description: String,
          status: String,
          applications: [String],
          clientId: String, // Add clientId here
        })
      );

    const { id, title, description, status, clientId } = req.body;

    if (!id) {
      return res.status(400).json({ error: "Job ID is required" });
    }

    const updateData: any = {};
    if (title) updateData.title = title;
    if (description) updateData.description = description;
    if (status) updateData.status = status;
    if (clientId) updateData.clientId = clientId;

    const job = await Job.findByIdAndUpdate(id, updateData, { new: true });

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
        clientId: job.clientId,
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
