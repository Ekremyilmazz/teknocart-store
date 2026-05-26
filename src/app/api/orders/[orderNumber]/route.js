import { NextResponse } from "next/server";
import { orderModel } from "@/models/order-model";
import { dbConnect } from "@/services/mongo";

export async function GET(request, { params }) {
  await dbConnect();
  const { orderNumber } = await params;

  const order = await orderModel.findOne({ orderNumber });

  if (!order) {
    return NextResponse.json({ error: "Order not found" }, { status: 404 });
  }

  return NextResponse.json(order);
}