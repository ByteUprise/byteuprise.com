import type { NextApiRequest, NextApiResponse } from "next";
import mongoose from "mongoose";
import connectDB from "@/lib/db";

// Blog schema for "blogs" collection in the admin database
const blogSchema = new mongoose.Schema(
  {
    title: String,
    content: String,
    author: String,
    thumbnail: String,
    tags: [String],
  },
  { timestamps: true }
);

let BlogModel: mongoose.Model<any>;

async function initModel(connection: mongoose.Connection) {
  if (!connection.models.Blog) {
    // Explicitly point to the "blogs" collection in the "admin" database
    BlogModel = connection.model("Blog", blogSchema, "blogs");
  } else {
    BlogModel = connection.models.Blog;
  }
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  try {
    // Connect to the admin DB
    const adminDB = await connectDB(process.env.MONGODB_URI_ADMIN!, "admin");
    console.log("Connected to admin database");

    // Initialize the model
    await initModel(adminDB);
    console.log("Blog model initialized");

    // Fetch blogs from the "blogs" collection in the admin database
    const blogs = await BlogModel.find({}).sort({ createdAt: -1 }).lean();
    console.log("Fetched blogs: ", blogs);

    // Check if blogs are found
    if (blogs.length === 0) {
      return res.status(404).json({ success: false, message: "No blogs found" });
    }

    // Send the response with the fetched blogs
    return res.status(200).json({ success: true, blogs });
  } catch (error) {
    console.error("Error fetching blogs:", error);
    return res.status(500).json({ success: false, message: "Server error", error });
  }
}
