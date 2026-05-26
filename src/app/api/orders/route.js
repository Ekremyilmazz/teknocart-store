import { NextResponse } from "next/server";
import { orderModel } from "@/models/order-model";
import { dbConnect } from "@/services/mongo";

export async function POST(request) {
  await dbConnect();
  const body = await request.json();

  const count = await orderModel.countDocuments();
  const orderNumber = `ORD-${String(count + 1).padStart(3, "0")}`;

  const order = await orderModel.create({ ...body, orderNumber });
  return NextResponse.json(order, { status: 201 });
}