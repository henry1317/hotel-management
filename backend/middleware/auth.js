import jwt from "jsonwebtoken";

export function verifyAdminToken(request, response, next) {
  const header = request.headers.authorization;

  if (!header?.startsWith("Bearer ")) {
    return response.status(401).json({ message: "Missing admin token." });
  }

  try {
    const token = header.replace("Bearer ", "");
    request.user = jwt.verify(token, process.env.JWT_SECRET || "change-me");
    return next();
  } catch (_error) {
    return response.status(401).json({ message: "Invalid admin token." });
  }
}
