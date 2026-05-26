import mongoose, { Schema } from "mongoose";

const schema = new Schema({
  id: {
    type: String,
    required: true,
    unique: true,
  },
  name: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
  price: {
    type: Number,
    required: true,
  },
  cover: {
    type: String,
  },
});

export const productModel = mongoose.models.products ?? mongoose.model("products", schema);