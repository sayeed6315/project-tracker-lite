<<<<<<< HEAD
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
=======
import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectDB } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import Project from '@/models/Project';
import { serializeProject } from '@/lib/projectUtils';
import { validateProjectInput } from '@/lib/projectValidation';
export async function PATCH(request, { params }) {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ message: 'Please log in.' }, { status: 401 });
    const { id } = await params;
    if (!mongoose.isValidObjectId(id))
      return NextResponse.json({ message: 'Project not found.' }, { status: 404 });
>>>>>>> 0dca377 (Changes done)
    let data;
    try {
      data = await request.json();
    } catch {
<<<<<<< HEAD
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
=======
      return NextResponse.json({ message: 'Invalid JSON body.' }, { status: 400 });
    }
    const validationError = validateProjectInput(data, { partial: true });
    if (validationError) return NextResponse.json({ message: validationError }, { status: 400 });
    await connectDB();
    const project = await Project.findOne({ _id: id, userId: user._id });
    if (!project) return NextResponse.json({ message: 'Project not found.' }, { status: 404 });
    for (const key of ['name', 'description', 'priority', 'dueDate', 'icon', 'tasks'])
>>>>>>> 0dca377 (Changes done)
      if (data[key] !== undefined) project[key] = data[key];
    await project.save();
    return NextResponse.json({ project: serializeProject(project) });
  } catch (error) {
<<<<<<< HEAD
    console.error(error);
    return NextResponse.json(
      { message: "Unable to update project." },
      { status: 500 },
    );
=======
    console.error('PATCH /api/projects/[id] failed:', error);
    const message =
      process.env.NODE_ENV === 'development'
        ? `Unable to update project: ${error?.message || 'Unknown server error'}`
        : 'Unable to update project. Check your database connection and try again.';
    return NextResponse.json({ message }, { status: 500 });
>>>>>>> 0dca377 (Changes done)
  }
}
export async function DELETE(request, { params }) {
  try {
    const user = await getCurrentUser();
<<<<<<< HEAD
    if (!user)
      return NextResponse.json({ message: "Please log in." }, { status: 401 });
    const { id } = await params;
    if (!mongoose.isValidObjectId(id))
      return NextResponse.json(
        { message: "Project not found." },
        { status: 404 },
      );
=======
    if (!user) return NextResponse.json({ message: 'Please log in.' }, { status: 401 });
    const { id } = await params;
    if (!mongoose.isValidObjectId(id))
      return NextResponse.json({ message: 'Project not found.' }, { status: 404 });
>>>>>>> 0dca377 (Changes done)
    await connectDB();
    const deleted = await Project.findOneAndDelete({
      _id: id,
      userId: user._id,
    });
<<<<<<< HEAD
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
=======
    if (!deleted) return NextResponse.json({ message: 'Project not found.' }, { status: 404 });
    return NextResponse.json({ message: 'Project deleted.' });
  } catch {
    return NextResponse.json({ message: 'Unable to delete project.' }, { status: 500 });
>>>>>>> 0dca377 (Changes done)
  }
}
