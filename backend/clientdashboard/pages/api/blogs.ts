import type { NextApiRequest, NextApiResponse } from "next";
import connectDB from "../../lib/db";
import mongoose from "mongoose";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  try {
    // Connect to adminDB
    const adminDB = await connectDB(process.env.MONGODB_URI_ADMIN as string, "adminDB");

    // Define the schema/model for blogs
    const Blog = adminDB.model("Blog", new mongoose.Schema({
      title: String,
      content: String,
      author: String,
      createdAt: Date,
    }, { collection: "blogs" }));

    // Fetch data from blogs collection in adminDB
    const blogs = await Blog.find({});

    // Send the response with the fetched data
    res.status(200).json({ success: true, blogs });
  } catch (error) {
    // Handle any errors
    res.status(500).json({ success: false, message: "Error fetching blogs" });
  }
}
