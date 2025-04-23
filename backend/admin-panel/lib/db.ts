import mongoose from "mongoose";
import dotenv from "dotenv";

// Load environment variables from .env.local
dotenv.config();

// Validate required environment variables
const requiredEnvVars = [
  "MONGODB_URI_ADMIN",
  "MONGODB_URI_USER",
  "MONGODB_URI_CLIENT",
];
for (const envVar of requiredEnvVars) {
  if (!process.env[envVar]) {
    throw new Error(`Missing required environment variable: ${envVar}`);
  }
}

// Store active connections
const connections: { [key: string]: mongoose.Connection } = {};

// Interface for database configuration
interface DBConfig {
  uri: string;
  name: string; // Friendly name for API usage (e.g., "adminDB")
  dbName: string; // Actual MongoDB database name (e.g., "admin-backend")
}

// Define database configurations
const dbConfigs: DBConfig[] = [
  {
    uri: process.env.MONGODB_URI_ADMIN!,
    name: "adminDB",
    dbName: "admin-backend",
  },
  {
    uri: process.env.MONGODB_URI_USER!,
    name: "userDB",
    dbName: "userbackend",
  },
  {
    uri: process.env.MONGODB_URI_CLIENT!,
    name: "clientDB",
    dbName: "clientdashboard",
  },
];

// Connect to a specific database
export const connectDB = async (dbName: string): Promise<mongoose.Connection> => {
  // Find the configuration for the requested database
  const config = dbConfigs.find((db) => db.name === dbName) as DBConfig;
  if (!config) {
    throw new Error(`Database configuration for ${dbName} not found`);
  }

  const { uri, name } = config;
  const actualDbName = config.dbName; // Explicitly access dbName to avoid destructuring issue

  // Validate URI
  if (!uri || !uri.startsWith("mongodb+srv://")) {
    throw new Error(`Invalid MongoDB URI for ${name}`);
  }

  // Check for existing connection
  if (connections[name] && connections[name].readyState === 1) {
    console.log(`Using existing connection to ${actualDbName} (${name})`);
    return connections[name];
  }

  try {
    console.log(`Attempting to connect to ${actualDbName} (${name})...`);
    const connection = await mongoose
      .createConnection(uri, {
        connectTimeoutMS: 10000,
        serverSelectionTimeoutMS: 10000,
      })
      .asPromise();

    connections[name] = connection;
    console.log(`Connected to ${actualDbName} (${name}) successfully`);
    return connection;
  } catch (error) {
    console.error(`Error connecting to ${actualDbName} (${name}):`, error);
    throw error;
  }
};

// Get an existing connection
export const getConnection = (dbName: string): mongoose.Connection => {
  if (!connections[dbName] || connections[dbName].readyState !== 1) {
    throw new Error(`No active connection to ${dbName}. Please connect first.`);
  }
  return connections[dbName];
};

// Close all connections (useful for testing or app shutdown)
export const closeAllConnections = async (): Promise<void> => {
  for (const [name, connection] of Object.entries(connections)) {
    if (connection.readyState === 1) {
      await connection.close();
      console.log(`Closed connection to ${name}`);
    }
  }
};

// Export default for backward compatibility
export default connectDB;