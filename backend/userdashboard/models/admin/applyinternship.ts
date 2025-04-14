import mongoose from 'mongoose';

const internshipSchema = new mongoose.Schema({
  title: String,
  description: String,
  // Add other fields as needed
});

export const getInternshipModel = (connection: mongoose.Connection) =>
  connection.model('Internship', internshipSchema);
