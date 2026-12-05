import mongoose from "mongoose";
const TaskSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    title: { type: String, required: true, trim: true },
    status: {
      type: String,
      enum: ["To Do", "In Progress", "Done"],
      default: "To Do",
    },
    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium",
    },
    assignee: { type: String, default: "" },
    dueDate: { type: String, default: "" },
  },
  { _id: false },
);
const ProjectSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    name: { type: String, required: true, trim: true },
    description: { type: String, default: "" },
    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium",
    },
    dueDate: { type: String, default: "" },
    icon: { type: String, default: "briefcase" },
    tasks: { type: [TaskSchema], default: [] },
  },
  { timestamps: true },
);
export default mongoose.models.Project ||
  mongoose.model("Project", ProjectSchema);
