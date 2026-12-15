<<<<<<< HEAD
import { NextResponse } from "next/server";
import { revokeCurrentSession, clearAuthCookie } from "@/lib/auth";
=======
import { NextResponse } from 'next/server';
import { revokeCurrentSession, clearAuthCookie } from '@/lib/auth';
>>>>>>> 0dca377 (Changes done)

export async function POST() {
  try {
    await revokeCurrentSession();
    const response = NextResponse.json({
<<<<<<< HEAD
      message: "Session revoked and logged out.",
=======
      message: 'Session revoked and logged out.',
>>>>>>> 0dca377 (Changes done)
    });
    response.cookies.set(clearAuthCookie);
    return response;
  } catch (error) {
<<<<<<< HEAD
    console.error("Logout session revocation failed:", error);
    return NextResponse.json(
      {
        message:
          "The database could not confirm logout. Please try again when the database is available.",
=======
    console.error('Logout session revocation failed:', error);
    return NextResponse.json(
      {
        message:
          'The database could not confirm logout. Please try again when the database is available.',
>>>>>>> 0dca377 (Changes done)
      },
      { status: 503 },
    );
  }
}
