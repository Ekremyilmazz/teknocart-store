import { NextResponse } from "next/server";
import { productModel } from "@/models/product-model";
import { dbConnect } from "@/services/mongo";


export async function PUT(request, { params }) {
  await dbConnect();
  const { id } = await params;
  const body = await request.json();
  const product = await productModel.findByIdAndUpdate(
    id,
    { $set: { ...body, price: Number(body.price) } },
    { returnDocument: "after" }
  );
  return NextResponse.json(product);
}

export async function DELETE(request, { params }) {
  await dbConnect();
  const { id } = await params;
  await productModel.findByIdAndDelete(id);
  return NextResponse.json({ success: true });
}