import "dotenv/config";
import express from "express";
import cors from "cors";
import roomsRoutes from "./routes/roomsRoutes.js";
import bookingsRoutes from "./routes/bookingsRoutes.js";
import paymentsRoutes from "./routes/paymentsRoutes.js";
import staysRoutes from "./routes/staysRoutes.js";
import invoicesRoutes from "./routes/invoicesRoutes.js";
import availabilityRoutes from "./routes/availabilityRoutes.js";
import servicesRoutes from "./routes/servicesRoutes.js";
import authRoutes from "./routes/authRoutes.js";
import adminRoutes from "./routes/adminRoutes.js";
import { verifyAdminToken } from "./middleware/auth.js";

const app = express();
const PORT = process.env.PORT || 4000;

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
  })
);
app.use(express.json());

app.get("/api/health", (_request, response) => {
  response.json({ status: "ok" });
});

app.use("/api/rooms", roomsRoutes);
app.use("/api/bookings", bookingsRoutes);
app.use("/api/payments", paymentsRoutes);
app.use("/api", staysRoutes);
app.use("/api/invoices", invoicesRoutes);
app.use("/api/availability", availabilityRoutes);
app.use("/api/services", servicesRoutes);
app.use("/api/auth", authRoutes);
app.use("/api/admin", verifyAdminToken, adminRoutes);

app.use((error, _request, response, _next) => {
  console.error(error);
  response.status(error.status || 500).json({
    message: error.message || "Internal server error",
  });
});

app.listen(PORT, () => {
  console.log(`Lake Naivasha Resort API listening on port ${PORT}`);
});
