import mongoose from "mongoose";

const CartSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      unique: true,
      required: true,
    },
    discountCode: { type: String },
    discountAmount: { type: Number, default: 0 },
  },
  { timestamps: true },
);

const CartModel = mongoose.models.Cart || mongoose.model("Cart", CartSchema);

export default CartModel;
