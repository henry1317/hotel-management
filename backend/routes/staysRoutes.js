import { Router } from "express";
import { checkInGuest, checkOutGuest } from "../controllers/staysController.js";

const router = Router();

router.post("/check-in/:bookingId", checkInGuest);
router.post("/check-out/:bookingId", checkOutGuest);

export default router;
