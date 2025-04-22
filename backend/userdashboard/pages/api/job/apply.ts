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
    status: {
      type: String,
      enum: ["pending", "approved", "rejected"],
      default: "pending",
    },
    clientId: {
      type: String, // Changed to String to handle clientId as a string
      required: true,
    },
  },
  { timestamps: true }
);

// Job Application Schema for user DB (optional, can be simplified)
const userApplicationSchema = new mongoose.Schema(
  {
    jobId: mongoose.Schema.Types.ObjectId,
    studentId: mongoose.Schema.Types.ObjectId,
    name: String,
    email: String,
    qualification: String,
    skills: String,
    status: {
      type: String,
      default: "pending",
    },
    clientId: {
      type: String, // Store clientId for reference in the user application
      required: true,
    },
    appliedAt: {
      type: Date,
      default: Date.now,
    },
  },
  { timestamps: true }
);

let JobApplicationModel: mongoose.Model<any>;
let UserApplicationModel: mongoose.Model<any>;

async function initModels(adminConn: mongoose.Connection, userConn: mongoose.Connection) {
  if (!adminConn.models.JobApplication) {
    JobApplicationModel = adminConn.model("JobApplication", jobApplicationSchema);
  } else {
    JobApplicationModel = adminConn.models.JobApplication;
  }

  if (!userConn.models.UserApplication) {
    UserApplicationModel = userConn.model("UserApplication", userApplicationSchema);
  } else {
    UserApplicationModel = userConn.models.UserApplication;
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

    // Initialize models
    await initModels(adminDB, userDB);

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
      status: "pending",
      clientId: job.clientId, // This will work if clientId is a string in your job
    });

    // 4. Store application reference in user DB (including clientId)
    const userApplication = await UserApplicationModel.create({
      jobId: job._id,
      studentId: student._id, // Store studentId in user DB as well
      name,
      email,
      qualification,
      skills,
      status: "pending",
      clientId: job.clientId, // Storing the clientId in the user application
    });

    return res.status(201).json({ success: true, application, userApplication });
  } catch (error) {
    console.error("❌ Error while applying for job:", error);
    return res.status(500).json({ message: "Server error", error });
  }
}
