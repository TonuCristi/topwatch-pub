import mongoose from "mongoose";

const ProductSchema = new mongoose.Schema(
  {
    brand: { type: String, required: true },
    code: { type: String, required: true },
    slug: { type: String, required: true },
    category: { type: String, required: true },
    price: { type: Number, required: true },
    mechenism: { type: String, required: true },
    waterResitance: { type: String, required: true },
    caseDiameter: { type: String, required: true },
    bandDetails: { type: String, required: true },
    caseShape: { type: String, required: true },
    glassMaterial: { type: String, required: true },
    isAvailable: { type: Boolean, required: true },
    isFavorite: { type: Boolean, required: true },
  },
  { timestamps: true },
);

const ProductModel =
  mongoose.models.Product || mongoose.model("Product", ProductSchema);

export default ProductModel;
