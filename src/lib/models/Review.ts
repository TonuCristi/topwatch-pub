import mongoose from "mongoose";

const ReviewSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    content: { type: String, required: true },
    rating: { type: Number, required: true, default: 1 },
    productId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Product",
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
  },
  { timestamps: true },
);

const ReviewModel =
  mongoose.models.Review || mongoose.model("Review", ReviewSchema);

export default ReviewModel;
