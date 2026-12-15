<<<<<<< HEAD
import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) throw new Error("Please add MONGODB_URI to .env.local");
=======
import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI;
if (!MONGODB_URI) throw new Error('Please add MONGODB_URI to .env.local');
>>>>>>> 0dca377 (Changes done)

let cached = global.mongoose;
if (!cached) cached = global.mongoose = { conn: null, promise: null };

export async function connectDB() {
  if (cached.conn) return cached.conn;
  if (!cached.promise) {
    cached.promise = mongoose
      .connect(MONGODB_URI, { bufferCommands: false })
      .then((connection) => {
        cached.conn = connection;
        return connection;
      })
      .catch((error) => {
<<<<<<< HEAD
        // Allow a later request to retry after a temporary DNS/network/database failure.
=======
>>>>>>> 0dca377 (Changes done)
        cached.promise = null;
        cached.conn = null;
        throw error;
      });
  }
  return cached.promise;
}
