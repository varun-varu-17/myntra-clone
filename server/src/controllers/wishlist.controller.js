import Wishlist from "../models/wishlist.model.js";

/* GET USER WISHLIST */
export const getWishlist = async (req, res) => {
  let wishlist = await Wishlist.findOne({ userId: req.user.id })
    .populate("products");

  if (!wishlist) {
    wishlist = await Wishlist.create({
      userId: req.user.id,
      products: [],
    });
  }

  res.json(wishlist);
};

/* TOGGLE WISHLIST */
export const toggleWishlist = async (req, res) => {
  const { productId } = req.body;

  let wishlist = await Wishlist.findOne({ userId: req.user.id });

  if (!wishlist) {
    wishlist = await Wishlist.create({
      userId: req.user.id,
      products: [productId],
    });
  } else {
    const exists = wishlist.products.includes(productId);

    wishlist.products = exists
      ? wishlist.products.filter(
          (id) => id.toString() !== productId
        )
      : [...wishlist.products, productId];

    await wishlist.save();
  }

  res.json(wishlist);
};
