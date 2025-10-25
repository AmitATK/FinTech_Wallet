import express from "express";
import { authMiddleware } from "../middleware/authMiddleware.js";
import { sendMoney, getHistory } from "../controllers/transactionController.js";

const router = express.Router();
router.post("/send", authMiddleware, sendMoney);
router.get("/history", authMiddleware, getHistory);

export default router;
