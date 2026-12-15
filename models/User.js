<<<<<<< HEAD
import mongoose from "mongoose";
const UserSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, default: "", trim: true },
=======
import mongoose from 'mongoose';
const UserSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, default: '', trim: true },
>>>>>>> 0dca377 (Changes done)
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: true },
<<<<<<< HEAD
    photo: { type: String, default: "" },
    preferences: {
      theme: { type: String, enum: ["light", "dark"], default: "light" },
=======
    photo: { type: String, default: '' },
    preferences: {
      theme: { type: String, enum: ['light', 'dark'], default: 'light' },
>>>>>>> 0dca377 (Changes done)
      sidebarCollapsed: { type: Boolean, default: false },
      notifications: { type: Boolean, default: true },
    },
  },
  { timestamps: true },
);
<<<<<<< HEAD
export default mongoose.models.User || mongoose.model("User", UserSchema);
=======
export default mongoose.models.User || mongoose.model('User', UserSchema);
>>>>>>> 0dca377 (Changes done)
