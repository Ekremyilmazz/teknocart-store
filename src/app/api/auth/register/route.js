import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { userModel } from "@/models/user-model";
import { dbConnect } from "@/services/mongo";
import { randomUUID } from "crypto";

export async function POST(request) {
  try {
    await dbConnect();
    const { name, email, password } = await request.json();

    const existing = await userModel.findOne({ email });
    if (existing) {
      return NextResponse.json({ error: "Email already exists" }, { status: 400 });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await userModel.create({
      id: randomUUID(),
      name,
      email,
      password: hashedPassword,
      image: "/users/default.png",
      role: "user",
    });

    return NextResponse.json({ success: true }, { status: 201 });
  } catch (error) {
    console.log(error);
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}