import mongoose from "mongoose";

const BookingSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true
    },
    service: {
        type: String,
        required: true,
        enum: [
            "UI/UX Design",
            "Web App Development",
            "Mobile App Development",
            "E-commerce Solutions",
            "Digital Marketing & SEO",
            "AI & Machine Learning Solutions",
            "Cloud & DevOps"
        ]
    },
    date: {
        type: Date,
        required: true
    },
    status: {
        type: String,
        enum: ["Pending", "Confirmed", "Cancelled"],
        default: "Confirmed"
    },
    srsDocument: {
        type: String, // This will store the file URL or path
        required: false
    }
}, { timestamps: true });

export default mongoose.models.Booking || mongoose.model("Booking", BookingSchema);
