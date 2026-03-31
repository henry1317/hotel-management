import { getBookingById, updateBooking, updateRoomStatus } from "../models/hotelRepository.js";

export function checkInGuest(request, response) {
  const booking = getBookingById(request.params.bookingId);

  if (!booking) {
    return response.status(404).json({ message: "Booking not found." });
  }

  updateBooking(booking.id, { status: "Checked In" });
  updateRoomStatus(booking.room_id, "Occupied");
  return response.json({ booking: getBookingById(booking.id) });
}

export function checkOutGuest(request, response) {
  const booking = getBookingById(request.params.bookingId);

  if (!booking) {
    return response.status(404).json({ message: "Booking not found." });
  }

  updateBooking(booking.id, { status: "Checked Out" });
  updateRoomStatus(booking.room_id, "Vacant");
  return response.json({ booking: getBookingById(booking.id) });
}
