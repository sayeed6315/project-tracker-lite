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
}

export async function createLoginSession(userId) {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    throw new Error("JWT_SECRET must contain at least 32 characters.");
  }
  await connectDB();
  const expiresAt = new Date(Date.now() + SESSION_DAYS * 24 * 60 * 60 * 1000);
  const token = jwt.sign({ sub: userId.toString() }, process.env.JWT_SECRET, {
    expiresIn: `${SESSION_DAYS}d`,
    issuer: "project-tracker-lite",
    audience: "project-tracker-user",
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
      issuer: "project-tracker-lite",
      audience: "project-tracker-user",
    });
    if (!payload.sub) return null;

    await connectDB();
    const session = await Session.findOne({
      userId: payload.sub,
      tokenHash: hashToken(token),
      revokedAt: null,
      expiresAt: { $gt: new Date() },
    }).select("_id");
    if (!session) return null;

    return await User.findById(payload.sub).select("-password");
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
      issuer: "project-tracker-lite",
      audience: "project-tracker-user",
    });
  } catch {
    // An invalid or expired token cannot authenticate, so there is no active session to revoke.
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
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: SESSION_DAYS * 24 * 60 * 60,
  };
}

export const clearAuthCookie = {
  name: COOKIE_NAME,
  value: "",
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax",
  path: "/",
  maxAge: 0,
};
