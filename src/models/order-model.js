import mongoose, { Schema } from "mongoose";

const orderItemSchema = new Schema({
  productId: { type: String, required: true },
  name: { type: String, required: true },
  price: { type: Number, required: true },
  quantity: { type: Number, required: true },
});

const orderSchema = new Schema({
  userId: { type: String, required: true },
  items: [orderItemSchema],
  total: { type: Number, required: true },
  orderNumber: { type: String, required: true, unique: true },
  status: {
    type: String,
    enum: ["pending", "processing", "shipped", "delivered"],
    default: "pending",
  },
}, { timestamps: true });

export const orderModel = mongoose.models.orders ?? mongoose.model("orders", orderSchema);