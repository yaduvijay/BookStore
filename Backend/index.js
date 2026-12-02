
import express from "express";
import mongoose from "mongoose";
import dotenv from "dotenv";
import bookRoute from "./Route/book.route.js";
import userRoute from "./Route/user.route.js"
import cors from "cors";

dotenv.config();

const app = express();

const port = process.env.PORT || 3000;
const URI = process.env.MongoDBURI;

// Middleware
app.use(express.json());
app.use(cors());

// Connect MongoDB
try {
    await mongoose.connect(URI);
    console.log("MongoDB connected successfully");
} catch (error) {
    console.log("Error connecting MongoDB:", error);
    process.exit(1);
}

// Routes
app.use("/book", bookRoute);
app.use("/user",userRoute)

app.get("/", (req, res) => {
    res.send("Bookstore");
});

// Start server
app.listen(port, () => {
    console.log(`Server listening on port ${port}`);
});
