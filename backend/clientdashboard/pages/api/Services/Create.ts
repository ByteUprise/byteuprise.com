import type { NextApiRequest, NextApiResponse } from "next";
import connectDB from "../../../lib/db";
import mongoose from "mongoose";
import cloudinary from "../../../lib/cloudinary";
import formidable from "formidable";

export const config = {
  api: {
    bodyParser: false,
  },
};

const services = [
  "UI/UX Design",
  "Web App Development",
  "Mobile App Development",
  "E-commerce Solutions",
  "Digital Marketing & SEO",
  "AI & Machine Learning Solutions",
  "Cloud & DevOps",
];

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method Not Allowed" });
  }

  const form = formidable({ multiples: false });

  form.parse(req, async (err, fields, files) => {
    if (err) return res.status(500).json({ error: "File parsing error." });

    const name = Array.isArray(fields.name) ? fields.name[0] : fields.name;
    const email = Array.isArray(fields.email) ? fields.email[0] : fields.email;
    const service = Array.isArray(fields.service) ? fields.service[0] : fields.service;
    const date = Array.isArray(fields.date) ? fields.date[0] : fields.date;
    const clientId = Array.isArray(fields.clientId) ? fields.clientId[0] : fields.clientId;

    if (!name || !email || !service || !date || !clientId) {
      return res.status(400).json({ error: "All fields including clientId are required." });
    }

    if (!services.includes(service)) {
      return res.status(400).json({ error: "Invalid service selected." });
    }

    try {
      const clientDB = await connectDB(process.env.MONGODB_URI as string, "clientDB");

      const Booking = clientDB.models.Booking || clientDB.model("Booking", new mongoose.Schema({
        name: String,
        email: String,
        service: String,
        date: Date,
        status: { type: String, enum: ["Pending", "Ongoing", "Completed"], default: "Pending" },
        srsDocument: String,
        clientId: { type: String, required: true },
      }));

      let srsDocumentUrl = "";

      if (files.srsDocument) {
        const file = Array.isArray(files.srsDocument) ? files.srsDocument[0] : files.srsDocument;
        const result = await cloudinary.uploader.upload(file.filepath, {
          folder: "bookings/srs_documents",
        });
        srsDocumentUrl = result.secure_url;
      }

      const booking = new Booking({
        name,
        email,
        service,
        date,
        status: "Pending",
        srsDocument: srsDocumentUrl || null,
        clientId,
      });

      await booking.save();

      return res.status(201).json({ message: "Service booked successfully!", booking });
    } catch (error: any) {
      return res.status(500).json({ error: error.message });
    }
  });
}
