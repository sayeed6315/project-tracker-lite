<<<<<<< HEAD
import crypto from "crypto";
import jwt from "jsonwebtoken";
import { cookies } from "next/headers";
import { connectDB } from "./db";
import User from "../models/User";
import Session from "../models/Session";

const COOKIE_NAME = "project_tracker_token";
const SESSION_DAYS = 7;

function hashToken(token) {
  return crypto.createHash("sha256").update(token).digest("hex");
=======
import crypto from 'crypto';
import jwt from 'jsonwebtoken';
import { cookies } from 'next/headers';
import { connectDB } from './db';
import User from '../models/User';
import Session from '../models/Session';

const COOKIE_NAME = 'project_tracker_token';
const SESSION_DAYS = 7;

function hashToken(token) {
  return crypto.createHash('sha256').update(token).digest('hex');
>>>>>>> 0dca377 (Changes done)
}

export async function createLoginSession(userId) {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
<<<<<<< HEAD
    throw new Error("JWT_SECRET must contain at least 32 characters.");
=======
    throw new Error('JWT_SECRET must contain at least 32 characters.');
>>>>>>> 0dca377 (Changes done)
  }
  await connectDB();
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  const token = jwt.sign({ sub: userId.toString() }, process.env.JWT_SECRET, {
    expiresIn: `${SESSION_DAYS}d`,
<<<<<<< HEAD
    issuer: "project-tracker-lite",
    audience: "project-tracker-user",
=======
    issuer: 'project-tracker-lite',
    audience: 'project-tracker-user',
>>>>>>> 0dca377 (Changes done)
  });
  await Session.create({ userId, tokenHash: hashToken(token), expiresAt });
  return token;
}

export async function getCurrentUser() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return null;

  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET, {
<<<<<<< HEAD
      issuer: "project-tracker-lite",
      audience: "project-tracker-user",
=======
      issuer: 'project-tracker-lite',
      audience: 'project-tracker-user',
>>>>>>> 0dca377 (Changes done)
    });
    if (!payload.sub) return null;

    await connectDB();
    const session = await Session.findOne({
      userId: payload.sub,
      tokenHash: hashToken(token),
      revokedAt: null,
      expiresAt: { $gt: new Date() },
<<<<<<< HEAD
    }).select("_id");
    if (!session) return null;

    return await User.findById(payload.sub).select("-password");
=======
    }).select('_id');
    if (!session) return null;

    return await User.findById(payload.sub).select('-password');
>>>>>>> 0dca377 (Changes done)
  } catch {
    return null;
  }
}

export async function revokeCurrentSession() {
  const cookieStore = await cookies();
  const token = cookieStore.get(COOKIE_NAME)?.value;
  if (!token) return;
  try {
    jwt.verify(token, process.env.JWT_SECRET, {
<<<<<<< HEAD
      issuer: "project-tracker-lite",
      audience: "project-tracker-user",
    });
  } catch {
    // An invalid or expired token cannot authenticate, so there is no active session to revoke.
=======
      issuer: 'project-tracker-lite',
      audience: 'project-tracker-user',
    });
  } catch {
>>>>>>> 0dca377 (Changes done)
    return;
  }
  await connectDB();
  await Session.updateOne(
    { tokenHash: hashToken(token), revokedAt: null },
    { $set: { revokedAt: new Date() } },
  );
}

export function authCookie(token) {
  return {
    name: COOKIE_NAME,
    value: token,
    httpOnly: true,
<<<<<<< HEAD
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
=======
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
>>>>>>> 0dca377 (Changes done)
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  };
}

export const clearAuthCookie = {
  name: COOKIE_NAME,
<<<<<<< HEAD
  value: "",
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
=======
  value: '',
  httpOnly: true,
  secure: process.env.NODE_ENV === 'production',
  sameSite: 'lax',
  path: '/',
>>>>>>> 0dca377 (Changes done)
  maxAge: 0,
};
