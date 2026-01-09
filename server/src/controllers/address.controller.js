import Address from "../models/address.model.js";

export const saveAddress = async (req, res) => {
  try {
    if (!req.user) {
      return res.status(401).json({ message: "Unauthorized" });
    }

    const address = await Address.create({
      userId: req.user._id,
      ...req.body,
    });

    res.status(201).json(address);
  } catch (error) {
    console.error("Save address error:", error);
    res.status(500).json({ message: "Failed to save address" });
  }
};


export const getMyAddresses = async (req, res) => {
  const addresses = await Address.find({ userId: req.user._id })
    .sort({ isDefault: -1, createdAt: -1 });

  res.json(addresses);
};

export const setDefaultAddress = async (req, res) => {
  const userId = req.user._id;
  const { addressId } = req.params;

  await Address.updateMany(
    { userId },
    { isDefault: false }
  );

  await Address.findByIdAndUpdate(addressId, {
    isDefault: true,
  });

  res.json({ message: "Default address updated" });
};
