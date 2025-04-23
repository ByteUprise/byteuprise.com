import { NextApiRequest, NextApiResponse } from 'next';
import { connectDB, getConnection } from '../../../../lib/db';
import mongoose, { Model } from 'mongoose';

interface Ebook {
  _id: mongoose.Types.ObjectId;
  title: string;
  author?: string;
  description?: string;
  createdAt: Date;
}

const ebookSchema = new mongoose.Schema({
  title: { type: String, required: true },
  author: { type: String, required: false },
  description: { type: String, required: false },
  createdAt: { type: Date, default: Date.now },
}, { collection: 'ebooks' });

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', ['GET']);
    return res.status(405).json({ message: `Method ${req.method} not allowed` });
  }

  try {
    console.log('Starting totalEbook handler...');
    // Connect to the adminDB database
    console.log('Initiating connection to adminDB...');
    await connectDB('adminDB');
    const connection = getConnection('adminDB');
    console.log('Connection to adminDB established successfully.');

    const EbookModel = connection.model<Ebook>('Ebook', ebookSchema, 'ebooks');
    
    console.log('Querying ebooks collection...');
    const totalEbooks = await EbookModel.countDocuments();
    console.log(`Retrieved ${totalEbooks} ebooks from the collection.`);

    res.status(200).json({ total: totalEbooks });
  } catch (error: any) {
    console.error('Error in totalEbook handler:', {
      message: error.message,
      code: error.code,
      syscall: error.syscall,
      hostname: error.hostname,
      stack: error.stack,
    });
    res.status(500).json({ 
      message: 'Error fetching total ebooks', 
      error: error.message || 'Internal Server Error' 
    });
  }
}