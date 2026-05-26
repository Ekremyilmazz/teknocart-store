import { NextResponse } from "next/server";
import { productModel } from "@/models/product-model";
import { dbConnect } from "@/services/mongo";
import { randomUUID } from "crypto";

export async function GET() {
  await dbConnect();
  const products = await productModel.find().lean();
  return NextResponse.json(products);
}

export async function POST(request) {
  await dbConnect();
  const body = await request.json();
  const product = await productModel.create({ ...body, id: randomUUID() });
  return NextResponse.json(product, { status: 201 });
}