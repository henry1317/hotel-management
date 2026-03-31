import { Router } from "express";
import {
  createNewBooking,
  getBookingDetails,
  listBookings,
} from "../controllers/bookingsController.js";

const router = Router();

router.get("/", listBookings);
router.get("/:bookingId", getBookingDetails);
router.post("/", createNewBooking);

export default router;
