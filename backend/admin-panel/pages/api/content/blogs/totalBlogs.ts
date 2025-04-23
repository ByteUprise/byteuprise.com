import { NextApiRequest, NextApiResponse } from 'next';
import { connectDB, getConnection } from '../../../../lib/db';
import mongoose, { Model } from 'mongoose';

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
}, { collection: 'blogs' });

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET']);
    return res.status(405).json({ message: `Method ${req.method} not allowed` });
  }

  try {
    // Connect to the adminDB database
    console.log('Initiating connection to adminDB...');
    await connectDB('adminDB');
    const connection = getConnection('adminDB');
    console.log('Connection to adminDB established.');

    const BlogModel = connection.model<Blog>('Blog', blogSchema, 'blogs');
    
    console.log('Counting blogs in the blogs collection...');
    const totalBlogs = await BlogModel.countDocuments();
    console.log(`Found ${totalBlogs} blogs.`);

    res.status(200).json({ total: totalBlogs });
  } catch (error: any) {
    console.error('Error in totalBlogs handler:', {
      message: error.message,
      code: error.code,
      syscall: error.syscall,
      hostname: error.hostname,
      stack: error.stack,
    });
    res.status(500).json({ 
      message: 'Error fetching total blogs', 
      error: error.message || 'Internal Server Error' 
    });
  }
}