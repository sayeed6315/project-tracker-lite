<<<<<<< HEAD
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { createLoginSession, authCookie } from "@/lib/auth";
=======
import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { connectDB } from '@/lib/db';
import User from '@/models/User';
import { createLoginSession, authCookie } from '@/lib/auth';
>>>>>>> 0dca377 (Changes done)

export async function POST(request) {
  try {
    let body;
    try {
      body = await request.json();
    } catch {
<<<<<<< HEAD
      return NextResponse.json(
        { message: "Invalid JSON body." },
        { status: 400 },
      );
    }
    const { email, password } = body || {};
    if (
      typeof email !== "string" ||
      typeof password !== "string" ||
      !email.trim() ||
      !password
    ) {
      return NextResponse.json(
        { message: "Email and password are required." },
        { status: 400 },
      );
    }
    if (Buffer.byteLength(password, "utf8") > 72)
      return NextResponse.json(
        { message: "Invalid email or password." },
        { status: 401 },
      );
    await connectDB();
    const user = await User.findOne({ email: email.trim().toLowerCase() });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return NextResponse.json(
        { message: "Invalid email or password." },
        { status: 401 },
      );
=======
      return NextResponse.json({ message: 'Invalid JSON body.' }, { status: 400 });
    }
    const { email, password } = body || {};
    if (typeof email !== 'string' || typeof password !== 'string' || !email.trim() || !password) {
      return NextResponse.json({ message: 'Email and password are required.' }, { status: 400 });
    }
    if (Buffer.byteLength(password, 'utf8') > 72)
      return NextResponse.json({ message: 'Invalid email or password.' }, { status: 401 });
    await connectDB();
    const user = await User.findOne({ email: email.trim().toLowerCase() });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return NextResponse.json({ message: 'Invalid email or password.' }, { status: 401 });
>>>>>>> 0dca377 (Changes done)
    }
    const token = await createLoginSession(user._id);
    const response = NextResponse.json({
      user: {
        id: user._id.toString(),
        name: `${user.firstName} ${user.lastName}`,
        email: user.email,
      },
    });
    response.cookies.set(authCookie(token));
    return response;
  } catch (error) {
<<<<<<< HEAD
    console.error("Login error:", error);
    return NextResponse.json(
      {
        message:
          "Unable to log in. Check your database connection and configuration.",
=======
    console.error('Login error:', error);
    return NextResponse.json(
      {
        message: 'Unable to log in. Check your database connection and configuration.',
>>>>>>> 0dca377 (Changes done)
      },
      { status: 500 },
    );
  }
}
