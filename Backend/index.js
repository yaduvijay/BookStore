
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import bookRoute from "./Route/book.route.js";
import userRoute from "./Route/user.route.js";
import cors from "cors";

dotenv.config();

const app = express();

const port = process.env.PORT || 3000;
const URI = process.env.MongoDBURI;

// Middleware
app.use(express.json());

const allowedOrigins = [
  "http://localhost:5173",
  "https://book-store-orcin-psi.vercel.app",
  process.env.FRONTEND_URL
].filter(Boolean);

app.use(cors({
  origin: allowedOrigins,
  credentials: true
}));

// MongoDB connection reuse
let dbConnectionPromise;

async function connectDB() {
  if (!URI) {
    throw new Error("MongoDBURI environment variable is missing");
  }

  if (mongoose.connection.readyState === 1) {
    return;
  }

  if (!dbConnectionPromise) {
    dbConnectionPromise = mongoose.connect(URI).catch((error) => {
      dbConnectionPromise = null;
      throw error;
    });
  }

  await dbConnectionPromise;
}

// Connect before handling API requests
app.use(async (req, res, next) => {
  try {
    await connectDB();
    next();
  } catch (error) {
    console.error("MongoDB connection error:", error);
    res.status(503).json({
      message: "Database connection failed"
    });
  }
});

// Routes
app.use("/book", bookRoute);
app.use("/user", userRoute);

app.get("/", (req, res) => {
  res.send("Bookstore API is running");
});

// Error handler
app.use((error, req, res, next) => {
  console.error(error);
  res.status(500).json({
    message: "Internal Server Error"
  });
});

// Render / local server
if (!process.env.VERCEL) {
  app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
  });
}

// Vercel serverless export
export default app;
