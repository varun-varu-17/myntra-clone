import Cart from "../models/cart.model.js";
import Order from "../models/order.model.js";

export const placeOrder = async (req, res) => {
  try {
    const userId = req.user._id;
    const { paymentMethod, address } = req.body;

    const cart = await Cart.findOne({ userId }).populate("items.productId");

    if (!cart || cart.items.length === 0) {
      return res.status(400).json({ message: "Cart is empty" });
    }

    const totalAmount = cart.items.reduce(
      (sum, item) => sum + item.productId.price * item.qty,
      0
    );

    const order = await Order.create({
      userId,
      items: cart.items.map((item) => ({
        productId: item.productId._id,
        qty: item.qty,
      })),
      totalAmount,
      address,
      paymentMethod,
      paymentStatus: "SUCCESS",
      orderStatus: "PLACED",
    });

    // 🔥🔥🔥 DELETE CART COMPLETELY
    await Cart.deleteOne({ userId });

    res.status(201).json(order);
  } catch (err) {
    console.error("Order error:", err);
    res.status(500).json({ message: "Order failed" });
  }
};


/* USER: MY ORDERS */
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({
      userId: req.user.id,
    })
      .populate("items.productId");

    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).json({
      message: "Failed to fetch orders",
    });
  }
};

/* ADMIN: ALL ORDERS */
export const getAllOrders = async (req, res) => {
  const orders = await Order.find()
    .populate("userId", "name email")
    .populate("items.productId")
    .sort({ createdAt: -1 });

  res.json(orders);
};

/* ADMIN: UPDATE ORDER STATUS */
export const updateOrderStatus = async (req, res) => {
  const { status } = req.body;

  const order = await Order.findByIdAndUpdate(
    req.params.id,
    { orderStatus: status },
    { new: true }
  );

  res.json(order);
};

export const createOrder = async (req, res) => {
  const { address, paymentMethod } = req.body;

  // 1️⃣ Get user's cart
  const cart = await Cart.findOne({ userId: req.user.id }).populate(
    "items.productId"
  );

  if (!cart || cart.items.length === 0) {
    return res.status(400).json({ message: "Cart is empty" });
  }

  // 2️⃣ Prepare order items
  const orderItems = cart.items.map((item) => ({
    productId: item.productId._id,
    qty: item.qty,
    price: item.productId.price,
  }));

  // 3️⃣ Calculate total
  const totalAmount = orderItems.reduce(
    (sum, i) => sum + i.qty * i.price,
    0
  );

  // 4️⃣ Create order
  const order = await Order.create({
    userId: req.user.id,
    items: orderItems,
    totalAmount,
    address,
    paymentMethod,
    paymentStatus: "SUCCESS",
    orderStatus: "PLACED",
  });

  // 5️⃣ Clear cart
  cart.items = [];
  await cart.save();

  res.json(order);
};
