import type { NextApiRequest, NextApiResponse } from "next";
import connectDB from "../../../lib/db";
import mongoose from "mongoose";

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  try {
    // Connect to clientDB
    const clientDB = await connectDB(process.env.MONGODB_URI as string, "clientDB");

    // Define Booking model
    const Booking =
      clientDB.models.Booking ||
      clientDB.model(
        "Booking",
        new mongoose.Schema({
          date: Date,
          service: String,
          status: String,
          clientId: String,
          customerName: String,
          notes: String,
        })
      );

    const { clientId } = req.query;

    if (!clientId || typeof clientId !== "string") {
      return res.status(400).json({ error: "clientId is required" });
    }

    // Fetch bookings for the specific clientId
    const bookings = await Booking.find({ clientId });

    return res.status(200).json({ bookings });
  } catch (error: any) {
    return res.status(500).json({ error: error.message });
  }
}
