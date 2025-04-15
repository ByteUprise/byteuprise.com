// pages/api/internship/apply.ts
import type { NextApiRequest, NextApiResponse } from "next";
import connectDB from "@/lib/db"; // adjust the path if needed
import mongoose from "mongoose";

// Import schema (define this in separate model file)
const applicationSchema = new mongoose.Schema({
  internshipId: mongoose.Schema.Types.ObjectId,
  studentId: mongoose.Schema.Types.ObjectId,
  name: String,
  email: String,
  qualification: String,
});

let ApplicationModel: mongoose.Model<any>;

async function initModels(connection: mongoose.Connection) {
  if (!connection.models.Application) {
    ApplicationModel = connection.model("Application", applicationSchema);
  } else {
    ApplicationModel = connection.models.Application;
  }
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    const { objectId, name, email, qualification } = req.body;

    if (!objectId || !name || !email || !qualification) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    // 1. Connect to both DBs
    const adminDB = await connectDB(process.env.MONGODB_URI_ADMIN!, "admin");
    const userDB = await connectDB(process.env.MONGODB_URI_USER!, "user");

    await initModels(adminDB);

    // 2. Find student by email in userDB
    const user = await userDB.collection("users").findOne({ email });

    if (!user) {
      return res.status(404).json({ message: "User not found in user DB" });
    }

    // 3. Save application in adminDB
    const application = await ApplicationModel.create({
      internshipId: new mongoose.Types.ObjectId(objectId),
      studentId: user._id,
      name,
      email,
      qualification,
    });

    res.status(201).json({ success: true, application });
  } catch (err) {
    console.error("Error in apply API:", err);
    res.status(500).json({ success: false, error: "Server error" });
  }
}
