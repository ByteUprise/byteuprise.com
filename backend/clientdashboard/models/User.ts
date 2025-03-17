import mongoose from "mongoose";

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  clientId: { type: String, unique: true }, // Unique clientId
});

// Auto-generate clientId before saving
UserSchema.pre("save", async function (next) {
  if (this.isNew) {
    const currentYear = new Date().getFullYear(); // Get the current year (e.g., 2025)
    const lastUser = await mongoose.model("User").findOne().sort({ clientId: -1 });

    let newNumber = 101; // Default start number

    if (lastUser && lastUser.clientId) {
      const lastNumber = parseInt(lastUser.clientId.slice(7)); // Extract last number
      if (!isNaN(lastNumber)) {
        newNumber = lastNumber + 1; // Increment last number
      }
    }

    this.clientId = `CLI${currentYear}${newNumber}`;
  }
  next();
});

export default mongoose.models.User || mongoose.model("User", UserSchema);
