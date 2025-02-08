import express from "express";
import payload from "payload";
import dotenv from "dotenv";

dotenv.config(); // Load environment variables

const app = express();

const start = async () => {
  try {
    // Initialize Payload CMS with config from payload.config.ts
    await payload.init({
      config: require("./payload.config").default,  // Use payload.config.ts for settings
    });

    // Payload automatically attaches its API routes, so no need for payload.express() or payload.router
    // You can start the server without needing to use these manually.

    // Start the server
    app.listen(3000, () => console.log("🚀 Server running on http://localhost:3000"));
  } catch (error) {
    console.error("Error starting the application", error);
  }
};

// Start the application
start();
