import { Router } from "express";
import { getInvoice } from "../controllers/invoicesController.js";

const router = Router();

router.get("/:bookingId", getInvoice);

export default router;
