import User from "../models/User.js";

export const getBalance = async (req, res) => {
  const user = await User.findById(req.userId);
  res.json({ balance: user.walletBalance });
};

export const addMoney = async (req, res) => {
  const { amount } = req.body;
  const user = await User.findById(req.userId);

  user.walletBalance += amount;
  await user.save();

  res.json({ balance: user.walletBalance });
};
