import { NextResponse } from "next/server";
import { jwtVerify } from "jose";

export async function GET(request) {
  const token = request.cookies.get("user_token")?.value;
  if (!token) return NextResponse.json({});
  try {
    const { payload } = await jwtVerify(token, new TextEncoder().encode(process.env.JWT_SECRET));
    return NextResponse.json({ name: payload.name, email: payload.email });
  } catch {
    return NextResponse.json({});
  }
}