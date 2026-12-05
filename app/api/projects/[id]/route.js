import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import Project from "@/models/Project";
import { serializeProject } from "@/lib/projectUtils";
import { validateProjectInput } from "@/lib/projectValidation";
export async function PATCH(request, { params }) {
  try {
    const user = await getCurrentUser();
    if (!user)
      return NextResponse.json({ message: "Please log in." }, { status: 401 });
    const { id } = await params;
    if (!mongoose.isValidObjectId(id))
      return NextResponse.json(
        { message: "Project not found." },
        { status: 404 },
      );
    let data;
    try {
      data = await request.json();
    } catch {
      return NextResponse.json(
        { message: "Invalid JSON body." },
        { status: 400 },
      );
    }
    const validationError = validateProjectInput(data, { partial: true });
    if (validationError)
      return NextResponse.json({ message: validationError }, { status: 400 });
    await connectDB();
    const project = await Project.findOne({ _id: id, userId: user._id });
    if (!project)
      return NextResponse.json(
        { message: "Project not found." },
        { status: 404 },
      );
    for (const key of [
      "name",
      "description",
      "priority",
      "dueDate",
      "icon",
      "tasks",
    ])
      if (data[key] !== undefined) project[key] = data[key];
    await project.save();
    return NextResponse.json({ project: serializeProject(project) });
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Unable to update project." },
      { status: 500 },
    );
  }
}
export async function DELETE(request, { params }) {
  try {
    const user = await getCurrentUser();
    if (!user)
      return NextResponse.json({ message: "Please log in." }, { status: 401 });
    const { id } = await params;
    if (!mongoose.isValidObjectId(id))
      return NextResponse.json(
        { message: "Project not found." },
        { status: 404 },
      );
    await connectDB();
    const deleted = await Project.findOneAndDelete({
      _id: id,
      userId: user._id,
    });
    if (!deleted)
      return NextResponse.json(
        { message: "Project not found." },
        { status: 404 },
      );
    return NextResponse.json({ message: "Project deleted." });
  } catch {
    return NextResponse.json(
      { message: "Unable to delete project." },
      { status: 500 },
    );
  }
}
