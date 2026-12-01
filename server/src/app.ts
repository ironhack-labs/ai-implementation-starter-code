// ℹ️ Loads environment variables from a .env file into process.env
try {
  process.loadEnvFile();
} catch {
  console.warn(".env file not found, using default environment values");
}

// Imports Express (a Node.js framework for handling HTTP requests) and initializes the server
import express from "express";
import type { RequestHandler } from "express";
import config from "./config/index.ts";
import connectDB from "./db/index.ts";
import indexRouter from "./routes/index.routes.ts";
import handleErrors from "./errors/index.ts";

const app = express();

// ℹ️ Loads and applies global middleware (CORS, JSON parsing, etc.) for server configurations
config(app);

// ℹ️ Middleware that establishes a database connection. Ensures the connection is created on every request. Required for serverless deployments.
const connectDatabase: RequestHandler = async (_req, _res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    next(error);
  }
};
app.use(connectDatabase);

// ℹ️ Test Route. Can be left and used for waking up the server if idle
app.get("/", (_req, res) => {
  res.json({ message: "Server is running!" });
});

// 👇 Defines and applies route handlers
app.use("/api", indexRouter);

// ❗ Centralized error handling (must be placed after routes)
handleErrors(app);

export default app;
