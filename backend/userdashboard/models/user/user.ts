import mongoose from 'mongoose';

const studentSchema = new mongoose.Schema({
  name: String,
  email: String,
  qualification: String,
});

export const getStudentModel = (connection: mongoose.Connection) =>
  connection.model('Student', studentSchema);
