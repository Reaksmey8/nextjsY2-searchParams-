import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const baseUrl = process.env.ISHOP_BASE_URL;

    if (!baseUrl) {
      return NextResponse.json(
        { message: "Server is missing ISHOP_BASE_URL." },
        { status: 500 }
      );
    }

    const registerData = await request.json();

    const response = await fetch(
      `${baseUrl}/users/user-signup?emailVerified=true`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(registerData),
      }
    );

    const data = await response.json().catch(() => null);

    if (!response.ok) {
      return NextResponse.json(
        data ?? { message: "Registration failed." },
        { status: response.status }
      );
    }

    return NextResponse.json(data, { status: response.status });
  } catch (error) {
    console.error("Registration proxy error:", error);
    return NextResponse.json(
      { message: "Unable to register right now." },
      { status: 500 }
    );
  }
}
