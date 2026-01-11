import mongoose from "mongoose";

const SaleSchema = new mongoose.Schema(
  {
    items: [
      {
        productId: mongoose.Schema.Types.ObjectId,
        name: String,
        price: Number,
        qty: Number,
      },
    ],
    total: Number,
    cashier: String,
    paymentMethod: String,
  },
  { timestamps: true }
);

export default mongoose.models.Sale ||
  mongoose.model("Sale", SaleSchema);
