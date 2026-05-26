import { NextResponse } from "next/server";
import { orderModel } from "@/models/order-model";
import { dbConnect } from "@/services/mongo";

export async function PUT(request, { params }) {
  await dbConnect();
  const { status } = await request.json();
  const order = await orderModel.findByIdAndUpdate(params.id, { status }, { new: true });
  return NextResponse.json(order);
}