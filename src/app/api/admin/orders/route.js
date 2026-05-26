import { NextResponse } from "next/server";
import { orderModel } from "@/models/order-model";
import { dbConnect } from "@/services/mongo";

export async function GET() {
  await dbConnect();
  const orders = await orderModel.find().sort({ createdAt: -1 }).lean();
  return NextResponse.json(orders);
}