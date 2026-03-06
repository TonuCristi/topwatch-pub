import mongoose from "mongoose";

const FavoriteSchema = new mongoose.Schema(
  {
    productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
  },
  { timestamps: true }
);

const FavoriteModel =
  mongoose.models.Favorite || mongoose.model("Favorite", FavoriteSchema);

export default FavoriteModel;
