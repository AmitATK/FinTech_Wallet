import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { getBalance, addMoney } from "../controllers/walletController.js";

const router = express.Router();
router.get("/balance", authMiddleware, getBalance);
router.post("/add", authMiddleware, addMoney);

export default router;
