import {
  cancelBooking,
  createBooking,
  createGuest,
  getBookingById,
  getDashboardMetrics,
  getRoomById,
  getRooms,
  hasBookingConflict,
  isRoomAvailable,
  queryBookings,
  updateBooking,
  updateGuest,
  updateRoomStatus,
} from "../models/hotelRepository.js";

export function getDashboard(_request, response) {
  return response.json(getDashboardMetrics());
}

export function getReservationList(request, response) {
  const { status, search } = request.query;
  return response.json({
    bookings: queryBookings({ status, search }),
  });
}

export function getRoomStatusList(_request, response) {
  return response.json({
    rooms: getRooms(),
  });
}

export function patchReservation(request, response) {
  const booking = getBookingById(request.params.bookingId);

  if (!booking) {
    return response.status(404).json({ message: "Booking not found." });
  }

  const {
    check_in_date,
    check_out_date,
    payment_status,
    status,
    special_requests,
    guest,
  } = request.body;

  if (
    (check_in_date || check_out_date) &&
    hasBookingConflict(
      booking.room_id,
      check_in_date || booking.check_in_date,
      check_out_date || booking.check_out_date,
      booking.id
    )
  ) {
    return response.status(409).json({ message: "Updated dates conflict with another booking." });
  }

  if (guest) {
    updateGuest(booking.guest_id, {
      name: guest.name ?? booking.guest.name,
      email: guest.email ?? booking.guest.email,
      phone: guest.phone ?? booking.guest.phone,
      id_number: guest.id_number ?? booking.guest.id_number,
    });
  }

  const updated = updateBooking(booking.id, {
    ...(check_in_date ? { check_in_date } : {}),
    ...(check_out_date ? { check_out_date } : {}),
    ...(payment_status ? { payment_status } : {}),
    ...(status ? { status } : {}),
    ...(special_requests !== undefined ? { special_requests } : {}),
  });

  if (status === "Checked In") {
    updateRoomStatus(booking.room_id, "Occupied");
  }

  if (status === "Checked Out" || status === "Cancelled") {
    updateRoomStatus(booking.room_id, "Vacant");
  }

  return response.json({ booking: updated });
}

export function removeReservation(request, response) {
  const booking = cancelBooking(request.params.bookingId);

  if (!booking) {
    return response.status(404).json({ message: "Booking not found." });
  }

  updateRoomStatus(booking.room_id, "Vacant");
  return response.json({ booking });
}

export function createManualReservation(request, response) {
  const {
    roomId,
    checkInDate,
    checkOutDate,
    totalAmount,
    paymentStatus,
    guest,
    specialRequests,
  } = request.body;

  if (!roomId || !checkInDate || !checkOutDate || !guest) {
    return response.status(400).json({ message: "Missing required reservation fields." });
  }

  const room = getRoomById(roomId);
  if (!room) {
    return response.status(404).json({ message: "Room not found." });
  }

  if (!isRoomAvailable(roomId, checkInDate, checkOutDate)) {
    return response.status(409).json({ message: "Selected room is not available." });
  }

  const guestRecord = createGuest(guest);
  const booking = createBooking({
    guest_id: guestRecord.id,
    room_id: Number(roomId),
    check_in_date: checkInDate,
    check_out_date: checkOutDate,
    total_amount: Number(totalAmount || room.price_per_night),
    payment_status: paymentStatus || "Pending",
    special_requests: specialRequests || "",
  });

  return response.status(201).json({ booking: getBookingById(booking.id) });
}

export function patchRoomStatus(request, response) {
  const { status } = request.body;

  if (!status) {
    return response.status(400).json({ message: "Room status is required." });
  }

  const room = updateRoomStatus(request.params.roomId, status);

  if (!room) {
    return response.status(404).json({ message: "Room not found." });
  }

  return response.json({ room });
}
