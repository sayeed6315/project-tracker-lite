<<<<<<< HEAD
import { NextResponse } from "next/server";
import { connectDB } from "@/lib/db";
import { getCurrentUser } from "@/lib/auth";
import User from "@/models/User";
=======
import { NextResponse } from 'next/server';
import { connectDB } from '@/lib/db';
import { getCurrentUser } from '@/lib/auth';
import User from '@/models/User';
>>>>>>> 0dca377 (Changes done)

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function GET() {
  try {
    const user = await getCurrentUser();
<<<<<<< HEAD
    if (!user)
      return NextResponse.json(
        { message: "Not authenticated." },
        { status: 401 },
      );
    return NextResponse.json({
      user: {
        id: user._id.toString(),
        name: [user.firstName, user.lastName].filter(Boolean).join(" "),
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        photo: user.photo || "",
        preferences: user.preferences || {
          theme: "light",
=======
    if (!user) return NextResponse.json({ message: 'Not authenticated.' }, { status: 401 });
    return NextResponse.json({
      user: {
        id: user._id.toString(),
        name: [user.firstName, user.lastName].filter(Boolean).join(' '),
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        photo: user.photo || '',
        preferences: user.preferences || {
          theme: 'light',
>>>>>>> 0dca377 (Changes done)
          sidebarCollapsed: false,
          notifications: true,
        },
      },
    });
  } catch {
<<<<<<< HEAD
    return NextResponse.json(
      { message: "Unable to load your profile." },
      { status: 500 },
    );
=======
    return NextResponse.json({ message: 'Unable to load your profile.' }, { status: 500 });
>>>>>>> 0dca377 (Changes done)
  }
}

export async function PATCH(request) {
  try {
    const user = await getCurrentUser();
<<<<<<< HEAD
    if (!user)
      return NextResponse.json(
        { message: "Not authenticated." },
        { status: 401 },
      );
=======
    if (!user) return NextResponse.json({ message: 'Not authenticated.' }, { status: 401 });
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
    if (
      !data ||
      typeof data !== "object" ||
      Array.isArray(data) ||
      Object.keys(data).some(
        (key) =>
          !["firstName", "lastName", "photo", "email", "preferences"].includes(
            key,
          ),
      )
    ) {
      return NextResponse.json(
        { message: "Invalid profile update." },
        { status: 400 },
      );
    }
    if (
      data.firstName !== undefined &&
      (typeof data.firstName !== "string" ||
        !data.firstName.trim() ||
        data.firstName.trim().length > 60)
    )
      return NextResponse.json(
        { message: "First name must be 1–60 characters." },
        { status: 400 },
      );
    if (
      data.lastName !== undefined &&
      (typeof data.lastName !== "string" || data.lastName.trim().length > 60)
    )
      return NextResponse.json(
        { message: "Last name must be 1–60 characters." },
        { status: 400 },
      );
    if (
      data.email !== undefined &&
      (typeof data.email !== "string" ||
        !emailPattern.test(data.email.trim().toLowerCase()) ||
        data.email.trim().length > 254)
    )
      return NextResponse.json(
        { message: "Enter a valid email address." },
        { status: 400 },
      );
=======
      return NextResponse.json({ message: 'Invalid JSON body.' }, { status: 400 });
    }
    if (
      !data ||
      typeof data !== 'object' ||
      Array.isArray(data) ||
      Object.keys(data).some(
        (key) => !['firstName', 'lastName', 'photo', 'email', 'preferences'].includes(key),
      )
    ) {
      return NextResponse.json({ message: 'Invalid profile update.' }, { status: 400 });
    }
    if (
      data.firstName !== undefined &&
      (typeof data.firstName !== 'string' ||
        !data.firstName.trim() ||
        data.firstName.trim().length > 60)
    )
      return NextResponse.json({ message: 'First name must be 1–60 characters.' }, { status: 400 });
    if (
      data.lastName !== undefined &&
      (typeof data.lastName !== 'string' || data.lastName.trim().length > 60)
    )
      return NextResponse.json({ message: 'Last name must be 1–60 characters.' }, { status: 400 });
    if (
      data.email !== undefined &&
      (typeof data.email !== 'string' ||
        !emailPattern.test(data.email.trim().toLowerCase()) ||
        data.email.trim().length > 254)
    )
      return NextResponse.json({ message: 'Enter a valid email address.' }, { status: 400 });
>>>>>>> 0dca377 (Changes done)
    if (data.preferences !== undefined) {
      const prefs = data.preferences;
      if (
        !prefs ||
<<<<<<< HEAD
        typeof prefs !== "object" ||
        Array.isArray(prefs) ||
        Object.keys(prefs).some(
          (key) =>
            !["theme", "sidebarCollapsed", "notifications"].includes(key),
        ) ||
        (prefs.theme !== undefined &&
          !["light", "dark"].includes(prefs.theme)) ||
        (prefs.sidebarCollapsed !== undefined &&
          typeof prefs.sidebarCollapsed !== "boolean") ||
        (prefs.notifications !== undefined &&
          typeof prefs.notifications !== "boolean")
      ) {
        return NextResponse.json(
          { message: "Invalid preferences." },
          { status: 400 },
        );
=======
        typeof prefs !== 'object' ||
        Array.isArray(prefs) ||
        Object.keys(prefs).some(
          (key) => !['theme', 'sidebarCollapsed', 'notifications'].includes(key),
        ) ||
        (prefs.theme !== undefined && !['light', 'dark'].includes(prefs.theme)) ||
        (prefs.sidebarCollapsed !== undefined && typeof prefs.sidebarCollapsed !== 'boolean') ||
        (prefs.notifications !== undefined && typeof prefs.notifications !== 'boolean')
      ) {
        return NextResponse.json({ message: 'Invalid preferences.' }, { status: 400 });
>>>>>>> 0dca377 (Changes done)
      }
    }
    if (data.photo !== undefined) {
      const validPhoto =
<<<<<<< HEAD
        typeof data.photo === "string" &&
        (data.photo === "" ||
          /^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(
            data.photo,
          ));
      if (!validPhoto || Buffer.byteLength(data.photo, "utf8") > 1_500_000)
        return NextResponse.json(
          { message: "Choose a supported image smaller than 1.5 MB." },
=======
        typeof data.photo === 'string' &&
        (data.photo === '' ||
          /^data:image\/(png|jpeg|webp|gif);base64,[A-Za-z0-9+/=]+$/.test(data.photo));
      if (!validPhoto || Buffer.byteLength(data.photo, 'utf8') > 1_500_000)
        return NextResponse.json(
          { message: 'Choose a supported image smaller than 1.5 MB.' },
>>>>>>> 0dca377 (Changes done)
          { status: 400 },
        );
    }
    await connectDB();
    if (data.firstName !== undefined) user.firstName = data.firstName.trim();
    if (data.lastName !== undefined) user.lastName = data.lastName.trim();
    if (data.photo !== undefined) user.photo = data.photo;
    if (data.preferences !== undefined)
      user.preferences = {
        ...(user.preferences?.toObject?.() || user.preferences || {}),
        ...data.preferences,
      };
    if (data.email !== undefined) {
      const normalizedEmail = data.email.trim().toLowerCase();
      const existing = await User.findOne({
        email: normalizedEmail,
        _id: { $ne: user._id },
      });
      if (existing)
<<<<<<< HEAD
        return NextResponse.json(
          { message: "That email is already in use." },
          { status: 409 },
        );
=======
        return NextResponse.json({ message: 'That email is already in use.' }, { status: 409 });
>>>>>>> 0dca377 (Changes done)
      user.email = normalizedEmail;
    }
    await user.save();
    return NextResponse.json({
      user: {
        id: user._id.toString(),
<<<<<<< HEAD
        name: [user.firstName, user.lastName].filter(Boolean).join(" "),
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        photo: user.photo || "",
        preferences: user.preferences || {
          theme: "light",
=======
        name: [user.firstName, user.lastName].filter(Boolean).join(' '),
        firstName: user.firstName,
        lastName: user.lastName,
        email: user.email,
        photo: user.photo || '',
        preferences: user.preferences || {
          theme: 'light',
>>>>>>> 0dca377 (Changes done)
          sidebarCollapsed: false,
          notifications: true,
        },
      },
    });
  } catch (error) {
    if (error?.code === 11000)
<<<<<<< HEAD
      return NextResponse.json(
        { message: "That email is already in use." },
        { status: 409 },
      );
    return NextResponse.json(
      { message: "Unable to update profile." },
      { status: 500 },
    );
=======
      return NextResponse.json({ message: 'That email is already in use.' }, { status: 409 });
    return NextResponse.json({ message: 'Unable to update profile.' }, { status: 500 });
>>>>>>> 0dca377 (Changes done)
  }
}
