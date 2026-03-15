import express from "express";
import { connectDB } from "./config/db.config.js";
import router from "./router/index.js";
import { rateLimitingMiddleware } from "./middlewares/rate-limiting.middleware.js";

const app = express();
const port = 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
// app.use(rateLimitingMiddleware); // Apply rate limiting middleware to all routes

app.get("/", (_req, res) => {
  res.send("Hello, redis learning Server");
});

app.use("/api/v1", router);

const startServer = async () => {
  await connectDB();
  app.listen(port, () => {
    console.log(`Server is running at http://localhost:${port}`);
  });
};

startServer().catch((error) => {
  console.error("Unable to start server:", error);
  process.exit(1);
});
