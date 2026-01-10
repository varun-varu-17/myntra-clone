import User from "../models/user.model.js";
import Order from "../models/order.model.js";
import Product from "../models/product.model.js";

export const getAdminAnalytics = async (req, res) => {
  try {
    const totalUsers = await User.countDocuments({ role: "USER" });
    const totalSellers = await User.countDocuments({ role: "SELLER" });

    const totalRevenueAgg = await Order.aggregate([
      { $group: { _id: null, total: { $sum: "$totalAmount" } } }
    ]);

    const salesByDate = await Order.aggregate([
      {
        $group: {
          _id: {
            $dateToString: { format: "%Y-%m-%d", date: "$createdAt" }
          },
          sales: { $sum: "$totalAmount" }
        }
      },
      { $sort: { _id: 1 } }
    ]);

    res.json({
      totalUsers,
      totalSellers,
      revenue: totalRevenueAgg[0]?.total || 0,
      salesByDate
    });
  } catch (err) {
    res.status(500).json({ message: "Admin analytics failed" });
  }
};


/* GET ALL SELLERS */
// export const getSellers = async (req, res) => {
//   const sellers = await User.find({ role: "SELLER" });
//   res.json(sellers);
// };

/* APPROVE SELLER */
export const approveSeller = async (req, res) => {
  const user = await User.findByIdAndUpdate(
    req.params.id,
    { role: "SELLER", approved: true },
    { new: true }
  );

  res.json(user);
};

/* GET ALL PRODUCTS */
export const getAllProducts = async (req, res) => {
  const products = await Product.find().populate("sellerId", "name email");
  res.json(products);
};

/* APPROVE PRODUCT */
export const approveProduct = async (req, res) => {
  await Product.findByIdAndUpdate(req.params.id, { isApproved: true });
  res.json({ message: "Product approved" });
};

export const getAllOrders = async (req, res) => {
  const orders = await Order.find()
    .populate("userId", "name email")
    .populate("items.productId");

  res.json(orders);
};

export const updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    const order = await Order.findById(req.params.id);
    if (!order) {
      return res.status(404).json({ message: "Order not found" });
    }

    order.orderStatus = status;
    await order.save();

    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
};

/* 👥 GET ALL USERS */
export const getSellers = async (req, res) => {
  try {
    const users = await User.find({
      role: { $ne: "ADMIN" }, // 🚫 exclude admin
    }).select("-password");

    res.json(users);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

/* ✅ APPROVE & PROMOTE USER TO SELLER */

