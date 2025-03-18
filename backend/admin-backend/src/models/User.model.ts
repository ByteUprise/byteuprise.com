import { userDB } from '@/payload.config';
import mongoose from 'mongoose';

// Define the User schema for userDB
const userSchema = new mongoose.Schema({
    userId: {
        type: String,
        required: true,
        unique: true,
    },
    email: {
        type: String,
        required: false, // Adjust based on your needs
    },
    name: {
        type: String,
        required: false,
    },
    createdAt: {
        type: Date,
        default: Date.now,
    },
    // Add other fields as needed (e.g., applications, roles)
}, {
    timestamps: true,
});

// Create the model (only if not already defined)
// export const User = mongoose.models.User || mongoose.model('User', userSchema);
export const User = userDB.model('User', userSchema);
// Export the userDB connection from payload.config.ts
// export { userDB } from '../payload.config';