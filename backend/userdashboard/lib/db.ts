// import mongoose from "mongoose";

//  const MONGODB_URI = process.env.MONGODB_URI as string;

//  if (!MONGODB_URI) {
//    throw new Error("Please define the MONGODB_URI environment variable");
//  }

//  const connectDB = async () => {
//    if (mongoose.connections[0].readyState) return;
//   await mongoose.connect(MONGODB_URI);
// };

//  export default connectDB;
import mongoose from "mongoose";

const adminUri = process.env.ADMIN_DB_URI ||" mongodb+srv://admin:admin@admin-backend.hcxlx.mongodb.net/?retryWrites=true&w=majority&appName=admin-backend;"
const userUri = process.env.USER_DB_URI || "mongodb+srv://admin:admin@admin-backend.hcxlx.mongodb.net/?retryWrites=true&w=majority&appName=admin-backend";
const clientUri = process.env.CLIENT_DB_URI || "mongodb+srv://admin:admin@admin-backend.hcxlx.mongodb.net/?retryWrites=true&w=majority&appName=admin-backend";

const connections: Record<string, mongoose.Connection> = {};

export const connectDB = async () => {
  if (!connections["admin"]) {
    connections["admin"] = await mongoose.createConnection(adminUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
  }

  if (!connections["user"]) {
    connections["user"] = await mongoose.createConnection(userUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
  }

  if (!connections["client"]) {
    connections["client"] = await mongoose.createConnection(clientUri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
  }

  console.log("Connected to admin, user, and client databases");
};

export { connections };
