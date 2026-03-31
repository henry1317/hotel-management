import { Router } from "express";
import { listAvailability } from "../controllers/availabilityController.js";

const router = Router();

router.get("/", listAvailability);

export default router;
