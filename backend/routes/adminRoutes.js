import { Router } from "express";
import {
  createManualReservation,
  getDashboard,
  getReservationList,
  getRoomStatusList,
  patchReservation,
  patchRoomStatus,
  removeReservation,
} from "../controllers/adminController.js";

const router = Router();

router.get("/dashboard", getDashboard);
router.get("/reservations", getReservationList);
router.post("/reservations", createManualReservation);
router.patch("/reservations/:bookingId", patchReservation);
router.delete("/reservations/:bookingId", removeReservation);
router.get("/rooms", getRoomStatusList);
router.patch("/rooms/:roomId/status", patchRoomStatus);

export default router;
