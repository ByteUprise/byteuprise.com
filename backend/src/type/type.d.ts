// Import the types from Next.js and Payload
import { NextApiRequest } from 'next';
import { Payload } from 'payload';

// Extend the NextApiRequest interface to include the 'payload' property
declare module 'next' {
  interface NextApiRequest {
    payload: Payload;
  }
}
