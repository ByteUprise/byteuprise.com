import { NextApiRequest, NextApiResponse } from 'next';
import connectDB from '../../../../lib/db';
import mongoose, { Model, Connection } from 'mongoose';

interface Blog {
  _id: mongoose.Types.ObjectId;
  title: string;
  content: string;
  createdAt: Date;
}

const blogSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    return res.status(405).json({ message: 'Method not allowed' });
  }

  try {
    const connection = await connectDB(process.env.MONGODB_URI_ADMIN || '', 'test');
    const BlogModel = connection.model<Blog>('Blog', blogSchema);
    const totalBlogs = await BlogModel.countDocuments();
    res.status(200).json({ total: totalBlogs });
  } catch (error) {
    console.error('Error in handler:', error);
    res.status(500).json({ message: 'Error fetching total blogs', error });
  }
}