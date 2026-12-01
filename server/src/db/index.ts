// ℹ️ Mongoose (ODM) handles the connection to MongoDB and provides schema-based modeling.
import mongoose from "mongoose";

async function connectDB(): Promise<void> {
  // Checks if a DB connection is already present. Prevents duplicate connections on serverless deployments like Vercel.
  if (mongoose.connection.readyState === 1) {
    return;
  }

  // ℹ️ Connects to MongoDB using the URI from environment variables.
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    throw new Error("MONGODB_URI is not set");
  }

  const response = await mongoose.connect(uri);
  const dbName = response.connections[0]?.name;
  console.log(`Connected to Mongo! Database name: "${dbName}"`);
}

export default connectDB;
