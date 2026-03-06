import { ObjectId } from "mongoose";

export type OrderItem = {
  _id: ObjectId;
  productId: string;
  quantity: number;
  price: number;
};

export type OrderStatus =
  | "pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "cancelled";

export type PaymentMethod = "card" | "applePay" | "cash";

export type PaymentStatus = "pending" | "paid" | "failed";

export type OrderResponse = {
  _id: ObjectId;
  email: string;
  phoneNumber: string;
  items: OrderItem[];
  totalAmount: number;
  discountCode: "";
  discountAmount: "";
  status: OrderStatus;
  shippingAddress: {
    city: string;
    address: string;
  };
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  orderNote: string;
  orderNumber: string;
  fullName: string;
  userId?: string;
  paydAt?: Date;
  deliveredAt?: Date;
  createdAt: Date;
};

export type Order = {
  id: string;
  email: string;
  phoneNumber: string;
  items: OrderItemProduct[];
  totalAmount: number;
  discountCode: "";
  discountAmount: "";
  status: OrderStatus;
  city: string;
  address: string;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  orderNote: string;
  orderNumber: string;
  fullName: string;
  userId?: string;
  paidAt?: Date;
  deliveredAt?: Date;
  createdAt: Date;
};

export type OrderListItem = {
  id: string;
  totalAmount: number;
  status: OrderStatus;
  orderNumber: string;
  totalQuantity: number;
  createdAt: Date;
};

export type OrderItemProduct = {
  id: string;
  brand: string;
  code: string;
  slug: string;
  image: string;
  price: number;
  quantity: number;
};
