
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

const corsOptions = {
    origin: [
        "http://localhost:5173",
        "https://book-store-tvoi.vercel.app"
    ],
    credentials: true,
    methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"]
};

// CORS must run before routes
app.use(cors(corsOptions));

// Explicitly handle preflight requests
app.options(/.*/, cors(corsOptions));

app.use(express.json());

// MongoDB connection
try {
    await mongoose.connect(URI);
    console.log("MongoDB connected successfully");
} catch (error) {
    console.log("MongoDB connection error:", error);
    process.exit(1);
}

// Routes
app.use("/book", bookRoute);
app.use("/user", userRoute);

app.get("/", (req, res) => {
    res.send("Bookstore");
});

app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});
