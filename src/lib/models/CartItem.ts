import mongoose from "mongoose";

const CartItemSchema = new mongoose.Schema(
  {
    quantity: { type: Number, required: true },
    productId: { type: mongoose.Schema.Types.ObjectId, ref: "Product" },
    cartId: { type: mongoose.Schema.Types.ObjectId, ref: "Cart" },
  },
  { timestamps: true },
);

const CartItemModel =
  mongoose.models.CartItem || mongoose.model("CartItem", CartItemSchema);

export default CartItemModel;
