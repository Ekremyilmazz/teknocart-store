import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { userModel } from "@/models/user-model";
import { dbConnect } from "@/services/mongo";

export async function POST(request) {
  try {
    const { email } = await request.json();

    await dbConnect();

    const user = await userModel.findOne({ email });

    if (!user || user.role !== "admin") {
      return NextResponse.json({ error: "unauthorized access" }, { status: 401 });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    const response = NextResponse.json({ success: true });
    response.cookies.set("admin_token", token, {
      httpOnly: true,
      maxAge: 60 * 60 * 24,
    });

    return response;
  } catch (error) {
    console.log(error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}