// index.js
import dotenv from "dotenv";
dotenv.config(); // load .env as early as possible

import express from "express";
import mongoose from "mongoose";
import cors from "cors";

import bookRoute from "./route/book.route.js";
import userRoute from "./route/user.route.js";

const app = express();

app.use(cors());
app.use(express.json());

// basic logger
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} - ${req.method} ${req.path}`);
  next();
});

const PORT = process.env.PORT || 4000;
const URI = process.env.MongoDBURI || process.env.MONGO_URI || "mongodb://localhost:27017/bookstore";

// connect to MongoDB (use promise)
mongoose
  .connect(URI, {
    // Mongoose 8+ doesn't require these, but okay to keep
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    // don't crash the process immediately if you want to retry, but for dev exit:
    process.exit(1);
  });

// defining routes (prefix with /api for clarity)
app.use("/api/book", bookRoute);
app.use("/api/user", userRoute);

// health-check
app.get("/health", (req, res) => res.json({ ok: true, time: new Date().toISOString() }));

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});
