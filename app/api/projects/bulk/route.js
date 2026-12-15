<<<<<<< HEAD
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import Project from "@/models/Project";
=======
import { NextResponse } from 'next/server';
import mongoose from 'mongoose';
import { connectDB } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import Project from '@/models/Project';
>>>>>>> 0dca377 (Changes done)

export async function DELETE(request) {
  try {
    const user = await getCurrentUser();
<<<<<<< HEAD
    if (!user)
      return NextResponse.json({ message: "Please log in." }, { status: 401 });
    const body = await request.json();
    const ids = Array.isArray(body?.ids) ? [...new Set(body.ids)] : [];
    if (
      !ids.length ||
      ids.length > 100 ||
      ids.some((id) => !mongoose.isValidObjectId(id))
    ) {
      return NextResponse.json(
        { message: "Select valid projects to delete." },
        { status: 400 },
      );
=======
    if (!user) return NextResponse.json({ message: 'Please log in.' }, { status: 401 });
    const body = await request.json();
    const ids = Array.isArray(body?.ids) ? [...new Set(body.ids)] : [];
    if (!ids.length || ids.length > 100 || ids.some((id) => !mongoose.isValidObjectId(id))) {
      return NextResponse.json({ message: 'Select valid projects to delete.' }, { status: 400 });
>>>>>>> 0dca377 (Changes done)
    }
    await connectDB();
    const result = await Project.deleteMany({
      _id: { $in: ids },
      userId: user._id,
    });
    return NextResponse.json({ deletedCount: result.deletedCount || 0 });
  } catch {
<<<<<<< HEAD
    return NextResponse.json(
      { message: "Unable to delete selected projects." },
      { status: 500 },
    );
=======
    return NextResponse.json({ message: 'Unable to delete selected projects.' }, { status: 500 });
>>>>>>> 0dca377 (Changes done)
  }
}
