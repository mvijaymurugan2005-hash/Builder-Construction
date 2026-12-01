import { NextResponse, type NextRequest } from "next/server";
import {
  createLocalAdminToken,
  isLocalAdminEnabled,
  LOCAL_ADMIN_COOKIE,
} from "@/lib/local-admin";

export async function POST(request: NextRequest) {
  if (!isLocalAdminEnabled()) {
    return NextResponse.json(
      { error: "Local preview login is disabled." },
      { status: 403 }
    );
  }

  try {
    const body = await request.json();
    const email = String(body.email || "").trim().toLowerCase();
    const password = String(body.password || "");

    const expectedEmail = (process.env.LOCAL_ADMIN_EMAIL || "")
      .trim()
      .toLowerCase();
    const expectedPassword = process.env.LOCAL_ADMIN_PASSWORD || "";

    if (email !== expectedEmail || password !== expectedPassword) {
      return NextResponse.json(
        { error: "Invalid email or password." },
        { status: 401 }
      );
    }

    const token = await createLocalAdminToken(email);
    const response = NextResponse.json({ success: true });
    response.cookies.set(LOCAL_ADMIN_COOKIE, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production" && request.nextUrl.protocol === "https:",
      path: "/",
      maxAge: 60 * 60 * 12, // 12 hours
    });

    return response;
  } catch {
    return NextResponse.json(
      { error: "Invalid request payload." },
      { status: 400 }
    );
  }
}
