import { Router } from "express";
import {
  createNewPayment,
  handleMpesaCallback,
  initiateMpesaPayment,
} from "../controllers/paymentsController.js";

const router = Router();

router.post("/mpesa/callback", handleMpesaCallback);
router.post("/mpesa/stk-push", initiateMpesaPayment);
router.post("/", createNewPayment);

export default router;
