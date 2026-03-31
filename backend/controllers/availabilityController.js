import { getAvailability } from "../models/hotelRepository.js";

export function listAvailability(request, response) {
  const { startDate, endDate, type } = request.query;

  if (!startDate || !endDate) {
    return response.status(400).json({ message: "startDate and endDate are required." });
  }

  return response.json({
    days: getAvailability(startDate, endDate, type),
  });
}
