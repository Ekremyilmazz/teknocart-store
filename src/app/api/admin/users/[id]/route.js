import { NextResponse } from "next/server";
import { userModel } from "@/models/user-model";
import { dbConnect } from "@/services/mongo";

export async function PUT(request, { params }) {
  await dbConnect();
  const { role } = await request.json();
  const user = await userModel.findByIdAndUpdate(params.id, { role }, { new: true });
  return NextResponse.json(user);
}

export async function DELETE(request, { params }) {
  await dbConnect();
  await userModel.findByIdAndDelete(params.id);
  return NextResponse.json({ success: true });
}