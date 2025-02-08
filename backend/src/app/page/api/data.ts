import { NextApiRequest, NextApiResponse } from 'next';
import payload from 'payload';

// Initialize Payload CMS and configure it with your config file
export default async function handler(
  req: NextApiRequest,
  res: NextApiResponse
) {
  try {
    // Initialize Payload CMS
    await payload.init({
      config: require('../../payload.config').default, // Adjust the path if necessary
    });

    if (req.method === 'GET') {
      // Example: Fetch data from a collection in Payload CMS
      const data = await payload.find({
        collection: 'newsletter', // Replace with your actual collection name
      });

      res.status(200).json(data);
    } else {
      res.status(405).json({ message: 'Method Not Allowed' });
    }
  } catch (error) {
    res.status(500).json({ message: 'Server Error', error });
  }
}
