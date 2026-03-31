import jwt from "jsonwebtoken";
import { getAdminByEmail } from "../models/hotelRepository.js";

export function loginAdmin(request, response) {
  const { email, password } = request.body;

  if (!email || !password) {
    return response.status(400).json({ message: "Email and password are required." });
  }

  const admin = getAdminByEmail(email);

  if (!admin || admin.password !== password) {
    return response.status(401).json({ message: "Invalid admin credentials." });
  }

  const token = jwt.sign(
    {
      sub: admin.id,
      email: admin.email,
      role: admin.role,
      name: admin.name,
    },
    process.env.JWT_SECRET || "change-me",
    { expiresIn: "12h" }
  );

  return response.json({
    token,
    admin: {
      id: admin.id,
      name: admin.name,
      email: admin.email,
      role: admin.role,
    },
  });
}
