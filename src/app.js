import mongoose from "mongoose";
import dotenv from "dotenv";
import cors from "cors";
import express from "express";

dotenv.config(); // Initialise or Configure dotenv to load environment variables from .env file

const app = express(); // Create an Express application

// Middleware
app.use(cors()); // Enable Cross-Origin Resource Sharing
app.use(express.json()); // Parse JSON request bodies 
                         // (Q. Why we need to parse it to JSON? 
                         // Ans. Because we are sending JSON data from the client to the server)

//Health Check (home routes)
app.get('/', (req, res) => res.send("ExpenseInsight API is Running!"));

// MongoDB Connection
mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
  ssl: true,
  tlsAllowInvalidCertificates: true // Only for development, remove in production
  })
  .then(() => console.log("✅ MongoDB Connected"))
  .catch((err) => console.log("❌ MongoDB Connection Error", err));


const PORT = process.env.PORT || 3005;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));
