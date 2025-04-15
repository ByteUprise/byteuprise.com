import type { NextApiRequest, NextApiResponse } from "next";
import mongoose from "mongoose";
import connectDB from "@/lib/db";

// Schema for job applications collection (admin DB)
const jobApplicationSchema = new mongoose.Schema({}, { strict: false });

let JobApplicationModel: mongoose.Model<any>;

async function initModel(connection: mongoose.Connection) {
  if (!connection.models.JobApplication) {
    JobApplicationModel = connection.model("JobApplication", jobApplicationSchema, "jobapplications");
  } else {
    JobApplicationModel = connection.models.JobApplication;
  }
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    const adminDB = await connectDB(process.env.MONGODB_URI_ADMIN!, "admin");
    await initModel(adminDB);

    const totalApplications = await JobApplicationModel.countDocuments();

    return res.status(200).json({ success: true, totalApplications });
  } catch (error) {
    console.error("❌ Error counting job applications:", error);
    return res.status(500).json({ success: false, message: "Server error", error });
  }
}
