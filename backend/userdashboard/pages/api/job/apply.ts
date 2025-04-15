import type { NextApiRequest, NextApiResponse } from "next";
import mongoose from "mongoose";
import connectDB from "@/lib/db";

// Job Application Schema for admin DB
const jobApplicationSchema = new mongoose.Schema(
  {
    jobId: mongoose.Schema.Types.ObjectId,
    studentId: mongoose.Schema.Types.ObjectId,
    name: String,
    email: String,
    qualification: String,
    skills: String,
  },
  { timestamps: true }
);

let JobApplicationModel: mongoose.Model<any>;

async function initModel(connection: mongoose.Connection) {
  if (!connection.models.JobApplication) {
    JobApplicationModel = connection.model("JobApplication", jobApplicationSchema);
  } else {
    JobApplicationModel = connection.models.JobApplication;
  }
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const { jobTitle, name, email, qualification, skills } = req.body;

  if (!jobTitle || !name || !email || !qualification || !skills) {
    return res.status(400).json({ message: "Missing required fields" });
  }

  try {
    // Connect all three DBs
    const adminDB = await connectDB(process.env.MONGODB_URI_ADMIN!, "admin");
    const userDB = await connectDB(process.env.MONGODB_URI_USER!, "user");
    const clientDB = await connectDB(process.env.MONGODB_URI_CLIENT!, "client");

    // Initialize model in admin DB
    await initModel(adminDB);

    // 1. Find job by title from client DB
    const job = await clientDB.collection("jobs").findOne({ title: jobTitle });

    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    // 2. Find student by email from user DB
    const student = await userDB.collection("users").findOne({ email });

    if (!student) {
      return res.status(404).json({ message: "Student not found" });
    }

    // 3. Create job application in admin DB
    const application = await JobApplicationModel.create({
      jobId: job._id,
      studentId: student._id,
      name,
      email,
      qualification,
      skills,
    });

    return res.status(201).json({ success: true, application });
  } catch (error) {
    console.error("❌ Error while applying for job:", error);
    return res.status(500).json({ message: "Server error", error });
  }
}
