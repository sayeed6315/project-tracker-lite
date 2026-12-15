<<<<<<< HEAD
import mongoose from "mongoose";
=======
import mongoose from 'mongoose';
>>>>>>> 0dca377 (Changes done)
const SessionSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
<<<<<<< HEAD
      ref: "User",
=======
      ref: 'User',
>>>>>>> 0dca377 (Changes done)
      required: true,
      index: true,
    },
    tokenHash: { type: String, required: true, unique: true, index: true },
    expiresAt: { type: Date, required: true, index: { expires: 0 } },
    revokedAt: { type: Date, default: null },
  },
  { timestamps: true },
);
<<<<<<< HEAD
export default mongoose.models.Session ||
  mongoose.model("Session", SessionSchema);
=======
export default mongoose.models.Session || mongoose.model('Session', SessionSchema);
>>>>>>> 0dca377 (Changes done)
