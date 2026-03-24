import mongoose from "mongoose";

/**
 * Establishes a connection to MongoDB using the MONGODB_URI environment variable.
 * Retries up to 5 times with exponential backoff on failure.
 */
export const connectDB = async (retries = 5, delay = 2000) => {
  const uri = process.env.MONGODB_URI;

  if (!uri) {
    console.warn("⚠️  MONGODB_URI is not set — running without database.");
    return;
  }

  for (let attempt = 1; attempt <= retries; attempt++) {
    try {
      await mongoose.connect(uri);
      console.log(`✅ MongoDB connected: ${mongoose.connection.host}`);
      return;
    } catch (err) {
      console.error(`❌ MongoDB connection attempt ${attempt}/${retries} failed: ${err.message}`);
      if (attempt < retries) {
        console.log(`   Retrying in ${delay / 1000}s...`);
        await new Promise((res) => setTimeout(res, delay));
        delay *= 2; // exponential backoff
      } else {
        console.error("   All connection attempts exhausted.");
        process.exit(1);
      }
    }
  }
};
