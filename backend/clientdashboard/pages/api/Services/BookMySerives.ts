import type { NextApiRequest, NextApiResponse } from "next";
import connectDB from "../../../lib/db";
import Booking from "../../../models/Booking";

const services = [
    "UI/UX Design",
    "Web App Development",
    "Mobile App Development",
    "E-commerce Solutions",
    "Digital Marketing & SEO",
    "AI & Machine Learning Solutions",
    "Cloud & DevOps"
];

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
    if (req.method !== "POST") {
        return res.status(405).json({ error: "Method Not Allowed" });
    }

    try {
        await connectDB();
        const { name, email, service, date } = req.body;

        if (!name || !email || !service || !date) {
            return res.status(400).json({ error: "All fields are required." });
        }

        if (!services.includes(service)) {
            return res.status(400).json({ error: "Invalid service selected." });
        }

        const booking = new Booking({
            name,
            email,
            service,
            date,
            status: "Confirmed"
        });

        await booking.save();

        return res.status(201).json({ message: "Service booked successfully!", booking });
    } catch (error: any) {
        return res.status(500).json({error:error.message});
    }
}