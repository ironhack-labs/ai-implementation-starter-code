import type { Application, ErrorRequestHandler, RequestHandler } from "express";

// ℹ️ Handles requests to undefined routes (404 Not Found)
const notFoundHandler: RequestHandler = (_req, res) => {
  res.status(404).json({ message: "This route does not exist" });
};

// ℹ️ Centralized generic error handling middleware. Whenever you call next(error), this middleware will handle the error
const errorHandler: ErrorRequestHandler = (err, req, res, _next) => {
  // always logs the error
  console.error("ERROR", req.method, req.path, err);

  // Sends a generic server error response if headers haven't been sent
  if (!res.headersSent) {
    res.status(500).json({
      message: "Internal server error. Check the server console for details",
    });
  }
};

function handleErrors(app: Application): void {
  app.use(notFoundHandler);
  app.use(errorHandler);
}

export default handleErrors;
