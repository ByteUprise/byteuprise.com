import type { NextApiRequest, NextApiResponse } from "next";
import connectDB from "../../../lib/db";
import mongoose from "mongoose";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    // Connect to adminDB
    const adminDB = await connectDB(process.env.MONGODB_URI_ADMIN as string, "adminDB");

    // Define the schema/model for job applications
    const JobApplication = adminDB.model("JobApplication", new mongoose.Schema({
      name: String,
      email: String,
      phone: String,
      resumeUrl: String,
      position: String,
      appliedAt: Date,
      status: String
    }, { collection: "jobapplications" }));

    // Fetch all job applications
    const jobApplications = await JobApplication.find({});

    // Send the response with the fetched data
    res.status(200).json({ success: true, jobApplications });
  } catch (error) {
    console.error("Error fetching job applications:", error);
    res.status(500).json({ success: false, message: "Error fetching job applications" });
  }
}
