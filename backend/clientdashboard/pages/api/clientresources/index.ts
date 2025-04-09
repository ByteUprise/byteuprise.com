import type { NextApiRequest, NextApiResponse } from "next";
import connectDB from "../../../lib/db";
import mongoose from "mongoose";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    // Connect to adminDB
    const adminDB = await connectDB(process.env.MONGODB_URI_ADMIN as string, "adminDB");

    // Define the schema/model for client-resources
    const ClientResource = adminDB.model("ClientResource", new mongoose.Schema({
      title: String,
      description: String,
      link: String,
    }, { collection: "client-resources" })); // 👈 this tells Mongoose the exact collection name

    // Fetch data from client-resources collection in adminDB
    const resources = await ClientResource.find({});

    // Send the response with the fetched data
    res.status(200).json({ success: true, resources });
  } catch (error) {
    // Handle any errors
    res.status(500).json({ success: false, message: "Error fetching data" });
  }
}
