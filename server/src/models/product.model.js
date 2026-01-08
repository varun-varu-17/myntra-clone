import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    title: String,
    price: Number,
    category: String,
    brand: String,
    images: [String],
    stock: Number,
    sellerId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User"
    },
    isApproved: { type: Boolean, default: false }
  },
  { timestamps: true }
);

export default mongoose.model("Product", productSchema);
