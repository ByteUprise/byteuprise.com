// import mongoose from 'mongoose';

// const studentSchema = new mongoose.Schema({
//   name: String,
//   email: String,
//   qualification: String,
// });

// export const getStudentModel = (connection: mongoose.Connection) =>
//   connection.model('Student', studentSchema);
import mongoose, { Schema, Document, Model, Connection } from 'mongoose';

export interface IAppliedInternship {
  internshipId: mongoose.Types.ObjectId;
  title: string;
  appliedAt: Date;
  status: string;
}

export interface IStudent extends Document {
  name?: string;
  email?: string;
  qualification?: string;
  appliedInternships: IAppliedInternship[];
}

const studentSchema = new Schema<IStudent>({
  name: { type: String },
  email: { type: String },
  qualification: { type: String },
  appliedInternships: [
    {
      internshipId: { type: mongoose.Schema.Types.ObjectId, ref: 'Internship' },
      title: { type: String },
      appliedAt: { type: Date, default: Date.now },
      status: { type: String },
    }
  ],
});

// ✅ This lets you connect using your multi-DB setup
export const getStudentModel = (conn: Connection): Model<IStudent> => {
  return conn.models.Student || conn.model<IStudent>('Student', studentSchema);
};
