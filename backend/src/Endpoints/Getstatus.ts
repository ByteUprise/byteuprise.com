import { PayloadRequest } from 'payload';

const getStatsHandler = async (req: PayloadRequest) => {
  try {
    const stats = await req.payload.find({
      collection: 'blogview',
    });

    return {
      status: 200,
      json: stats.docs, // Payload expects `{ status, json }`
    };
  } catch (error) {
    const err = error as Error; // Explicitly cast 'error' as an Error object

    return {
      status: 500,
      json: { message: 'Internal Server Error', error: err.message },
    };
  }
};

export default getStatsHandler;
