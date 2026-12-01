import app from "./app.ts";

// ℹ️ Defines the server port (default: 5005)
const port = process.env.PORT || 5005;

// ℹ️ Optional for serverless deployments like Vercel.
app.listen(port, () => {
  console.log(`Server listening. Local access on http://localhost:${port}`);
});
