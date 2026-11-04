import mongoose, { Schema, type Model } from "mongoose";

import { WAIST_MAX, WAIST_MIN, isValidWaists } from "@/lib/waist";

export type ProductFields = {
  name: string;
  brand: string;
  description: string;
  price: number;
  oldPrice?: number;
  waists: number[];
  stock: number;
  images: string[];
  featured: boolean;
  createdAt?: Date;
  updatedAt?: Date;
};

const productSchema = new Schema<ProductFields>(
  {
    name: { type: String, required: true, trim: true },
    brand: { type: String, default: "", trim: true },
    description: { type: String, default: "" },
    price: { type: Number, required: true, min: 0 },
    oldPrice: { type: Number, min: 0 },
    waists: {
      type: [Number],
      required: true,
      validate: {
        validator: isValidWaists,
        message: `Waist must be one or more even numbers between ${WAIST_MIN} and ${WAIST_MAX} inches.`,
      },
    },
    stock: { type: Number, default: 0, min: 0 },
    images: { type: [String], default: [] },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true },
);

productSchema.index({ featured: 1, createdAt: -1 });
productSchema.index({ createdAt: -1 });

export const ProductModel: Model<ProductFields> =
  (mongoose.models.Product as Model<ProductFields> | undefined) ??
  mongoose.model<ProductFields>("Product", productSchema);
