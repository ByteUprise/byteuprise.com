import mongoose, { Schema, Document } from 'mongoose';

export interface User extends Document {
  fullName: string;
  email: string;
  password: string;
  studentId: string;
}

const UserSchema: Schema = new Schema({
  fullName: { type: String, required: true, minlength: 3, maxlength: 50 },
  email: { type: String, required: true, unique: true, match: /^[^\s@]+@[^\s@]+\.[^\s@]+$/ },
  password: { type: String, required: true, minlength: 6, maxlength: 100 },
  studentId: { type: String, unique: true, required: true },
}, {
  timestamps: true,
});

export const UserModel = mongoose.models.User || mongoose.model<User>('User', UserSchema);

