import Cart from "../models/cart.model.js";

export const addToCart = async (req, res) => {
  const { productId } = req.body;

  let cart = await Cart.findOne({ userId: req.user.id });

  if (!cart) {
    cart = await Cart.create({
      userId: req.user.id,
      items: [{ productId, qty: 1 }]
    });
  } else {
    const item = cart.items.find(
      i => i.productId.toString() === productId
    );

    if (item) item.qty += 1;
    else cart.items.push({ productId, qty: 1 });

    await cart.save();
  }

  res.json(cart);
};

export const getCart = async (req, res) => {
  const cart = await Cart.findOne({ userId: req.user.id })
    .populate("items.productId");
  res.json(cart);
};

export const removeFromCart = async (req, res) => {
  const { productId } = req.params;

  const cart = await Cart.findOne({ userId: req.user.id });

  if (!cart) return res.json({ items: [] });

  cart.items = cart.items.filter(
    (i) => i.productId.toString() !== productId
  );

  await cart.save();
  res.json(cart);
};


/* UPDATE QTY */
export const updateQty = async (req, res) => {
  const { productId, qty } = req.body;

  const cart = await Cart.findOne({ userId: req.user.id });

  cart.items = cart.items.map((i) =>
    i.productId.toString() === productId
      ? { ...i, qty }
      : i
  );

  await cart.save();
  res.json(cart);
};

