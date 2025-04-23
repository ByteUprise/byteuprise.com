import type { NextApiRequest, NextApiResponse } from "next";
import mongoose from "mongoose";
import { connectDB, getConnection } from "../../../lib/db";

// Define a minimal schema for the students collection
const studentSchema = new mongoose.Schema({
  email: { type: String },
  password: { type: String },
  studentId: { type: String },
  appliedInternships: [
    {
      internshipId: { type: mongoose.Schema.Types.ObjectId },
      title: { type: String },
      appliedAt: { type: Date },
      status: { type: String },
      _id: { type: mongoose.Schema.Types.ObjectId },
    },
  ],
  __v: { type: Number },
}, { collection: "students" }); // Updated to "students"

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    res.setHeader("Allow", ["GET"]);
    return res.status(405).json({ success: false, message: `Method ${req.method} Not Allowed` });
  }

  try {
    // Connect to the userDB (maps to userbackend database)
    await connectDB("userDB");
    const connection = getConnection("userDB");

    // Define the Student model for the students collection
    const Student = connection.model("Student", studentSchema, "students"); // Updated to "students"

    // Count total students
    const total = await Student.countDocuments();

    return res.status(200).json({ total });
  } catch (error) {
    console.error("Error fetching total users:", error);
    return res.status(500).json({
      success: false,
      message: "Error fetching total users",
      error: error instanceof Error ? error.message : "Unknown error",
    });
  }
}