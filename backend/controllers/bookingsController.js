import {
  createBooking,
  createGuest,
  getBookingById,
  getBookings,
  getPaymentsByBookingId,
  getRoomById,
  getServicesByIds,
  isRoomAvailable,
} from "../models/hotelRepository.js";
import { sendBookingConfirmation } from "../services/emailService.js";
import { ensureInvoice } from "../services/invoiceService.js";

export function listBookings(_request, response) {
  response.json({ bookings: getBookings() });
}

export function getBookingDetails(request, response) {
  const booking = getBookingById(request.params.bookingId);

  if (!booking) {
    return response.status(404).json({ message: "Booking not found." });
  }

  return response.json({
    booking,
    payments: getPaymentsByBookingId(booking.id),
    invoiceUrl: `${request.protocol}://${request.get("host")}/api/invoices/${booking.id}`,
    paymentUrl: `${request.protocol}://${request.get("host")}/payment/${booking.id}`,
  });
}

export async function createNewBooking(request, response, next) {
  try {
    const {
      guest,
      roomId,
      bookingType = "stay",
      conferenceHallIds = [],
      checkInDate,
      checkOutDate,
      totalAmount,
      paymentMethod,
      specialRequests,
    } = request.body;

    if (!guest || !checkInDate || !checkOutDate || !totalAmount) {
      return response.status(400).json({ message: "Missing required booking fields." });
    }

    if (bookingType !== "conference" && !roomId) {
      return response.status(400).json({ message: "A room is required for stay bookings." });
    }

    const selectedConferenceHalls = getServicesByIds(conferenceHallIds);

    if (
      (bookingType === "conference" || bookingType === "stay+conference") &&
      selectedConferenceHalls.length === 0
    ) {
      return response.status(400).json({ message: "Select at least one conference hall." });
    }

    if (selectedConferenceHalls.some((hall) => hall.category !== "Meetings")) {
      return response.status(400).json({ message: "Invalid conference hall selection." });
    }

    if (bookingType !== "conference") {
      const room = getRoomById(roomId);
      if (!room) {
        return response.status(404).json({ message: "Room not found." });
      }

      if (!isRoomAvailable(roomId, checkInDate, checkOutDate)) {
        return response.status(409).json({ message: "Selected room is no longer available." });
      }
    }

    const guestRecord = createGuest(guest);
    const booking = createBooking({
      guest_id: guestRecord.id,
      booking_type: bookingType,
      room_id: roomId ? Number(roomId) : null,
      conference_hall_ids: selectedConferenceHalls.map((hall) => hall.id),
      check_in_date: checkInDate,
      check_out_date: checkOutDate,
      total_amount: Number(totalAmount),
      payment_method: paymentMethod,
      special_requests: specialRequests || "",
    });

    const fullBooking = getBookingById(booking.id);
    ensureInvoice(fullBooking.id);
    await sendBookingConfirmation(fullBooking);

    return response.status(201).json({
      booking: fullBooking,
      invoiceUrl: `${request.protocol}://${request.get("host")}/api/invoices/${fullBooking.id}`,
      paymentUrl: `${process.env.CLIENT_URL || "http://localhost:5173"}/payment/${fullBooking.id}`,
    });
  } catch (error) {
    return next(error);
  }
}
