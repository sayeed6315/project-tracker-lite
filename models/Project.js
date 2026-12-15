<<<<<<< HEAD
import mongoose from "mongoose";
=======
import mongoose from 'mongoose';
>>>>>>> 0dca377 (Changes done)
const TaskSchema = new mongoose.Schema(
  {
    id: { type: String, required: true },
    title: { type: String, required: true, trim: true },
    status: {
      type: String,
<<<<<<< HEAD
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
=======
      enum: ['To Do', 'In Progress', 'Done'],
      default: 'To Do',
    },
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High'],
      default: 'Medium',
    },
    assignee: { type: String, default: '' },
    dueDate: { type: String, default: '' },
>>>>>>> 0dca377 (Changes done)
  },
  { _id: false },
);
const ProjectSchema = new mongoose.Schema(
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
    name: { type: String, required: true, trim: true },
<<<<<<< HEAD
    description: { type: String, default: "" },
    priority: {
      type: String,
      enum: ["Low", "Medium", "High"],
      default: "Medium",
    },
    dueDate: { type: String, default: "" },
    icon: { type: String, default: "briefcase" },
=======
    description: { type: String, default: '' },
    priority: {
      type: String,
      enum: ['Low', 'Medium', 'High'],
      default: 'Medium',
    },
    dueDate: { type: String, default: '' },
    icon: { type: String, default: 'briefcase' },
>>>>>>> 0dca377 (Changes done)
    tasks: { type: [TaskSchema], default: [] },
  },
  { timestamps: true },
);
<<<<<<< HEAD
export default mongoose.models.Project ||
  mongoose.model("Project", ProjectSchema);
=======
export default mongoose.models.Project || mongoose.model('Project', ProjectSchema);
>>>>>>> 0dca377 (Changes done)
