import { cookies } from "next/headers";
import { NextRequest, NextResponse } from "next/server";

interface LoginResponse {
  type: string;
  accessToken: string;
  refreshToken: string;
  user: unknown;
}

export async function POST(request: NextRequest) {
  try {
    const baseUrl = process.env.ISHOP_BASE_URL;

    if (!baseUrl) {
      return NextResponse.json(
        { message: "Server is missing ISHOP_BASE_URL." },
        { status: 500 }
      );
    }

    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json(
        { message: "Email and password are required." },
        { status: 400 }
      );
    }

    const response = await fetch(`${baseUrl}/auth/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      return NextResponse.json(
        data ?? { message: "Login failed." },
        { status: response.status }
      );
    }

    const responseData = data as LoginResponse;
    const { type, accessToken, refreshToken, user } = responseData;
    const isProduction = process.env.NODE_ENV === "production";

    const nextResponse = NextResponse.json({ type, accessToken, user });

    nextResponse.cookies.set("access_token", accessToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60,
    });

    // add refresh token in cookie in brower
    const cookieData = await cookies();
    const cookieName = "refresh_ishop_token";
    const cookieValue = responseData?.refreshToken;

    cookieData.set(cookieName, cookieValue, {
      httpOnly: true,
      secure: isProduction,
      sameSite: "lax",
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });

    return nextResponse;
  } catch (error) {
    console.error("Login proxy error:", error);
    return NextResponse.json(
      { message: "Unable to login right now." },
      { status: 500 }
    );



  }
}
