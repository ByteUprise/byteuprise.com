 import mongoose from "mongoose";

 const connections: { [key: string]: mongoose.Connection } = {};

 const connectDB = async (uri: string, dbName: string) => {
   if (!uri) {
     throw new Error(`Please provide a valid MongoDB URI for ${dbName}`);
   }

   // Check if the connection already exists and is ready
   if (connections[dbName] && connections[dbName].readyState) {
     console.log(`Using existing connection to ${dbName}`);
     return connections[dbName];
   }

   try {
     const connection = await mongoose.createConnection(uri).asPromise();
     connections[dbName] = connection;
     console.log(`Connected to ${dbName} successfully`);
     return connection;
   } catch (error) {
     console.error(`Error connecting to ${dbName}:`, error);
     throw error;
   }
 };

export default connectDB;


