import type { NextApiRequest, NextApiResponse } from "next";
import connectDB from "../../lib/db";
import mongoose from "mongoose";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    // Connect to adminDB
    const adminDB = await connectDB(process.env.MONGODB_URI_ADMIN as string, "adminDB");

    // Define the schema/model for Internship
    const Internship = adminDB.model("Internship", new mongoose.Schema({
      title: String,
      description: String,
      duration: String,
      stipend: String,
      location: String,
      requirements: [String],
    }));

    // Fetch data from adminDB's Internship collection
    const internships = await Internship.find({});

    // Send the response with the fetched data
    res.status(200).json({ success: true, internships });
  } catch (error) {
    // Handle any errors
    res.status(500).json({ success: false, message: "Error fetching internship data" });
  }
}
