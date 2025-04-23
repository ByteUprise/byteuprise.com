import mongoose from "mongoose";

const BookingSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true },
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
        "Cloud & DevOps",
      ],
    },
    date: { type: Date, required: true },
    status: {
        type: String,
        enum: ["Pending", "Ongoing", "Completed"],
        default: "Pending",
      },      
    srsDocument: { type: String },
    clientId: { type: String, required: true }, // 👈 Added clientId
  },
  { timestamps: true }
);

export default mongoose.models.Booking ||
  mongoose.model("Booking", BookingSchema);
