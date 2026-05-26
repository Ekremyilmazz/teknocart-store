import { NextResponse } from "next/server";
import { productModel } from "@/models/product-model";
import { userModel } from "@/models/user-model";
import { orderModel } from "@/models/order-model";
import { dbConnect } from "@/services/mongo";

export async function GET() {
  await dbConnect();

  const [totalProducts, totalUsers, totalOrders, orders] = await Promise.all([
    productModel.countDocuments(),
    userModel.countDocuments(),
    orderModel.countDocuments(),
    orderModel.find().sort({ createdAt: -1 }).limit(5).lean(),
  ]);

  const totalRevenue = orders.reduce((sum, o) => sum + o.total, 0);

  return NextResponse.json({ totalProducts, totalUsers, totalOrders, totalRevenue, recentOrders: orders });
}