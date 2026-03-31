import { Router } from "express";
import { createRoom, listRooms } from "../controllers/roomsController.js";

const router = Router();

router.get("/", listRooms);
router.post("/", createRoom);

export default router;
