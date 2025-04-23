import type { NextApiRequest, NextApiResponse } from 'next';
import mongoose from 'mongoose';
import connectDB from '../../../lib/db'; // Your DB connection utility

// Define the booking schema based on the provided data structure
const bookingSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  service: { type: String, required: true },
  date: { type: Date, required: true },
  status: { 
    type: String, 
    enum: ['Approved', 'Rejected', 'Pending', 'Under-Review', 'Ongoing'], 
    default: 'Pending' 
  },
  srsDocument: { type: String },
  clientId: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now }
}, { collection: 'bookings' }); // Updated to target the 'bookings' collection

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'PUT') {
    res.setHeader('Allow', ['PUT']);
    return res.status(405).json({ error: `Method ${req.method} Not Allowed` });
  }

  const { id, status } = req.body;

  // Validate input
  if (!id || !mongoose.Types.ObjectId.isValid(id)) {
    return res.status(400).json({ error: 'Invalid booking ID' });
  }
  if (!status || !['Approved', 'Rejected', 'Pending', 'Under-Review', 'Ongoing'].includes(status)) {
    return res.status(400).json({ error: 'Invalid status' });
  }

  try {
    // Connect to the database
    const connection = await connectDB(process.env.MONGODB_URI_CLIENT || '', 'clientdashboard'); // Updated database name
    const Booking = connection.model('Booking', bookingSchema);

    // Update the booking status
    const updatedBooking = await Booking.findByIdAndUpdate(
      id,
      { status, updatedAt: new Date() },
      { new: true }
    ).lean();

    if (!updatedBooking) {
      return res.status(404).json({ error: 'Booking not found' });
    }

    return res.status(200).json({
      message: 'Booking status updated successfully',
      data: updatedBooking
    });
  } catch (error) {
    console.error('API error:', error);
    return res.status(500).json({ error: 'Internal Server Error' });
  }
}