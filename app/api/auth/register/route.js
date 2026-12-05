import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import User from "@/models/User";
import { createLoginSession, authCookie } from "@/lib/auth";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  try {
    let body;
    try {
      body = await request.json();
    } catch {
      return NextResponse.json(
        { message: "Invalid JSON body." },
        { status: 400 },
      );
    }
    const { firstName, lastName, email, password } = body || {};
    if (
      typeof firstName !== "string" ||
      (lastName !== undefined && typeof lastName !== "string") ||
      typeof email !== "string" ||
      typeof password !== "string"
    ) {
      return NextResponse.json(
        { message: "Enter your first name, email and password." },
        { status: 400 },
      );
    }
    const normalizedEmail = email.trim().toLowerCase();
    if (
      !firstName.trim() ||
      firstName.trim().length > 60 ||
      (lastName || "").trim().length > 60 ||
      !emailPattern.test(normalizedEmail) ||
      normalizedEmail.length > 254
    ) {
      return NextResponse.json(
        { message: "Enter valid name and email details." },
        { status: 400 },
      );
    }
    if (password.length < 8 || Buffer.byteLength(password, "utf8") > 72) {
      return NextResponse.json(
        {
          message:
            "Password must be at least 8 characters and no more than 72 UTF-8 bytes.",
        },
        { status: 400 },
      );
    }
    await connectDB();
    const user = await User.create({
      firstName: firstName.trim(),
      lastName: (lastName || "").trim(),
      email: normalizedEmail,
      password: await bcrypt.hash(password, 12),
    });
    const token = await createLoginSession(user._id);
    const response = NextResponse.json(
      {
        user: {
          id: user._id.toString(),
          name: [user.firstName, user.lastName].filter(Boolean).join(" "),
          email: user.email,
        },
      },
      { status: 201 },
    );
    response.cookies.set(authCookie(token));
    return response;
  } catch (error) {
    if (error?.code === 11000)
      return NextResponse.json(
        { message: "An account with this email already exists." },
        { status: 409 },
      );
    console.error("Registration error:", error);
    return NextResponse.json(
      {
        message:
          "Unable to create account. Check your database connection and configuration.",
      },
      { status: 500 },
    );
  }
}
