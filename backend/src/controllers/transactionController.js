import User from "../models/User.js";
import Transaction from "../models/Transaction.js";

export const sendMoney = async (req, res) => {
  const { receiverEmail, amount } = req.body;

  const sender = await User.findById(req.userId);
  const receiver = await User.findOne({ email: receiverEmail });

  if (!receiver) return res.status(404).json({ message: "Receiver not found" });
  if (sender.walletBalance < amount) return res.status(400).json({ message: "Insufficient balance" });

  sender.walletBalance -= amount;
  receiver.walletBalance += amount;

  await sender.save();
  await receiver.save();

  await Transaction.create({
    senderId: sender._id,
    receiverId: receiver._id,
    amount,
    type: "SEND"
  });

  return res.json({ message: "Transfer Successful", newBalance: sender.walletBalance });
};

export const getHistory = async (req, res) => {
  const txns = await Transaction.find({
    $or: [{ senderId: req.userId }, { receiverId: req.userId }]
  }).sort({ timestamp: -1 });

  res.json(txns);
};
