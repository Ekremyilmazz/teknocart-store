import { NextResponse } from "next/server";
import { userModel } from "@/models/user-model";
import { dbConnect } from "@/services/mongo";

export async function GET() {
  await dbConnect();
  const users = await userModel.find().lean();
  return NextResponse.json(users);
}