import mongoose from "mongoose";
const UserSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true, trim: true },
    lastName: { type: String, default: "", trim: true },
    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },
    password: { type: String, required: true },
    photo: { type: String, default: "" },
    preferences: {
      theme: { type: String, enum: ["light", "dark"], default: "light" },
      sidebarCollapsed: { type: Boolean, default: false },
      notifications: { type: Boolean, default: true },
    },
  },
  { timestamps: true },
);
export default mongoose.models.User || mongoose.model("User", UserSchema);
