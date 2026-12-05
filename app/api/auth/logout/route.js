import { NextResponse } from "next/server";
import { revokeCurrentSession, clearAuthCookie } from "@/lib/auth";

export async function POST() {
  try {
    await revokeCurrentSession();
    const response = NextResponse.json({
      message: "Session revoked and logged out.",
    });
    response.cookies.set(clearAuthCookie);
    return response;
  } catch (error) {
    console.error("Logout session revocation failed:", error);
    return NextResponse.json(
      {
        message:
          "The database could not confirm logout. Please try again when the database is available.",
      },
      { status: 503 },
    );
  }
}
