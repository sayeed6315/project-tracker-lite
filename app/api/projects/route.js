<<<<<<< HEAD
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import Project from "@/models/Project";
import { serializeProject } from "@/lib/projectUtils";
import { validateProjectInput } from "@/lib/projectValidation";
export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user)
      return NextResponse.json({ message: "Please log in." }, { status: 401 });
=======
import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import Project from '@/models/Project';
import { serializeProject } from '@/lib/projectUtils';
import { validateProjectInput } from '@/lib/projectValidation';
export async function GET() {
  try {
    const user = await getCurrentUser();
    if (!user) return NextResponse.json({ message: 'Please log in.' }, { status: 401 });
>>>>>>> 0dca377 (Changes done)
    await connectDB();
    const projects = await Project.find({ userId: user._id }).sort({
      createdAt: -1,
    });
    return NextResponse.json({ projects: projects.map(serializeProject) });
  } catch (error) {
    console.error(error);
<<<<<<< HEAD
    return NextResponse.json(
      { message: "Unable to load projects." },
      { status: 500 },
    );
=======
    return NextResponse.json({ message: 'Unable to load projects.' }, { status: 500 });
>>>>>>> 0dca377 (Changes done)
  }
}
export async function POST(request) {
  try {
    const user = await getCurrentUser();
<<<<<<< HEAD
    if (!user)
      return NextResponse.json({ message: "Please log in." }, { status: 401 });
=======
    if (!user) return NextResponse.json({ message: 'Please log in.' }, { status: 401 });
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
    const validationError = validateProjectInput(data);
    if (validationError)
      return NextResponse.json({ message: validationError }, { status: 400 });
=======
      return NextResponse.json({ message: 'Invalid JSON body.' }, { status: 400 });
    }
    const validationError = validateProjectInput(data);
    if (validationError) return NextResponse.json({ message: validationError }, { status: 400 });
>>>>>>> 0dca377 (Changes done)
    await connectDB();
    const project = await Project.create({
      userId: user._id,
      name: data.name.trim(),
<<<<<<< HEAD
      description: data.description || "",
      priority: data.priority || "Medium",
      dueDate: data.dueDate || "",
      icon: data.icon || "briefcase",
      tasks: data.tasks || [],
    });
    return NextResponse.json(
      { project: serializeProject(project) },
      { status: 201 },
    );
  } catch (error) {
    console.error(error);
    return NextResponse.json(
      { message: "Unable to create project." },
      { status: 500 },
    );
=======
      description: data.description || '',
      priority: data.priority || 'Medium',
      dueDate: data.dueDate || '',
      icon: data.icon || 'briefcase',
      tasks: data.tasks || [],
    });
    return NextResponse.json({ project: serializeProject(project) }, { status: 201 });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ message: 'Unable to create project.' }, { status: 500 });
>>>>>>> 0dca377 (Changes done)
  }
}
