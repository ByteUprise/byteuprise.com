import type { NextApiRequest, NextApiResponse } from "next";
import connectDB from "../../lib/db"; // make sure this handles dynamic DB connections
import mongoose from "mongoose";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    // Connect to adminDB using MONGODB_URI_ADMIN
    const adminDB = await connectDB(process.env.MONGODB_URI_ADMIN as string, "adminDB");

    // Define the schema/model for webinars
    const Webinar = adminDB.model("Webinar", new mongoose.Schema({
      title: String,
      description: String,
      date: Date,
      speaker: String,
      duration: String,
      tags: [String]
    }, { collection: "webinars" }));

    // Fetch all webinars
    const webinars = await Webinar.find({});

    // Respond with webinars
    res.status(200).json({ success: true, webinars });
  } catch (error) {
    console.error("Error fetching webinars:", error);
    res.status(500).json({ success: false, message: "Error fetching webinars" });
  }
}
