import { state } from "./mockData.js";

const asDate = (value) => new Date(`${value}T00:00:00`);

export function getRooms({ type, maxPrice, startDate, endDate } = {}) {
  let rooms = [...state.rooms];

  if (type) {
    rooms = rooms.filter((room) => room.type === type);
  }

  if (maxPrice) {
    rooms = rooms.filter((room) => room.price_per_night <= Number(maxPrice));
  }

  if (startDate && endDate) {
    rooms = rooms.filter((room) => isRoomAvailable(room.id, startDate, endDate));
  }

  return rooms;
}

export function getRoomById(roomId) {
  return state.rooms.find((room) => room.id === Number(roomId));
}

export function getServiceById(serviceId) {
  return state.services.find((service) => service.id === Number(serviceId));
}

export function getServicesByIds(serviceIds = []) {
  return serviceIds
    .map((serviceId) => getServiceById(serviceId))
    .filter(Boolean);
}

export function getBookings() {
  return state.bookings.map((booking) => ({
    ...booking,
    guest: state.guests.find((guest) => guest.id === booking.guest_id),
    room: getRoomById(booking.room_id),
    conferenceHalls: getServicesByIds(booking.conference_hall_ids),
  }));
}

export function getAdminByEmail(email) {
  return state.admins.find(
    (admin) => admin.email.toLowerCase() === String(email).toLowerCase()
  );
}

export function isRoomAvailable(roomId, startDate, endDate) {
  return !hasBookingConflict(roomId, startDate, endDate);
}

export function hasBookingConflict(roomId, startDate, endDate, excludeBookingId = null) {
  const start = asDate(startDate);
  const end = asDate(endDate);

  return state.bookings.some((booking) => {
    if (
      booking.room_id !== Number(roomId) ||
      booking.status === "Cancelled" ||
      booking.id === Number(excludeBookingId)
    ) {
      return false;
    }

    const bookingStart = asDate(booking.check_in_date);
    const bookingEnd = asDate(booking.check_out_date);
    return start < bookingEnd && end > bookingStart;
  });
}

export function getAvailability(startDate, endDate, type) {
  const days = [];
  const start = asDate(startDate);
  const end = asDate(endDate);
  const cursor = new Date(start);

  while (cursor < end) {
    const next = new Date(cursor);
    next.setDate(cursor.getDate() + 1);
    const dateString = cursor.toISOString().split("T")[0];
    const availableRooms = getRooms({
      type,
      startDate: dateString,
      endDate: next.toISOString().split("T")[0],
    }).length;

    days.push({
      date: dateString,
      label: cursor.toLocaleDateString("en-KE", { month: "short", day: "numeric" }),
      weekday: cursor.toLocaleDateString("en-KE", { weekday: "short" }),
      availableRooms,
    });

    cursor.setDate(cursor.getDate() + 1);
  }

  return days;
}

export function getDashboardMetrics() {
  const today = new Date().toISOString().split("T")[0];
  const activeBookings = state.bookings.filter((booking) => booking.status !== "Cancelled");
  const occupiedRooms = state.rooms.filter((room) => room.status === "Occupied").length;
  const todaysCheckIns = state.bookings.filter((booking) => booking.check_in_date === today);
  const todaysCheckOuts = state.bookings.filter((booking) => booking.check_out_date === today);
  const revenue = activeBookings.reduce(
    (sum, booking) => sum + Number(booking.total_amount || 0),
    0
  );

  return {
    totalBookings: activeBookings.length,
    occupancyRate: state.rooms.length
      ? Math.round((occupiedRooms / state.rooms.length) * 100)
      : 0,
    revenue,
    todayCheckIns: todaysCheckIns.length,
    todayCheckOuts: todaysCheckOuts.length,
    checkIns: todaysCheckIns.map((booking) => getBookingById(booking.id)),
    checkOuts: todaysCheckOuts.map((booking) => getBookingById(booking.id)),
  };
}

export function createGuest(guest) {
  const record = {
    id: state.guests.length + 1,
    ...guest,
  };
  state.guests.push(record);
  return record;
}

export function createBooking(booking) {
  const record = {
    id: state.bookings.length + 1,
    status: "Confirmed",
    payment_status: "Pending",
    ...booking,
  };
  state.bookings.push(record);
  return record;
}

export function createPayment(payment) {
  const record = {
    id: state.payments.length + 1,
    timestamp: new Date().toISOString(),
    ...payment,
  };
  state.payments.push(record);
  return record;
}

export function getPaymentsByBookingId(bookingId) {
  return state.payments.filter((payment) => payment.booking_id === Number(bookingId));
}

export function getPaymentByTransactionId(transactionId) {
  return state.payments.find((payment) => payment.transaction_id === transactionId);
}

export function createInvoice(invoice) {
  const record = {
    id: state.invoices.length + 1,
    generated_at: new Date().toISOString(),
    ...invoice,
  };
  state.invoices.push(record);
  return record;
}

export function getInvoiceByBookingId(bookingId) {
  return state.invoices.find((invoice) => invoice.booking_id === Number(bookingId));
}

export function getBookingById(bookingId) {
  const booking = state.bookings.find((entry) => entry.id === Number(bookingId));
  if (!booking) {
    return null;
  }

  return {
    ...booking,
    guest: state.guests.find((guest) => guest.id === booking.guest_id),
    room: getRoomById(booking.room_id),
    conferenceHalls: getServicesByIds(booking.conference_hall_ids),
  };
}

export function queryBookings({ status, search } = {}) {
  let bookings = getBookings();

  if (status && status !== "all") {
    const today = new Date().toISOString().split("T")[0];
    bookings = bookings.filter((booking) => {
      if (status === "upcoming") {
        return booking.check_in_date > today && booking.status !== "Cancelled";
      }
      if (status === "current") {
        return (
          booking.check_in_date <= today &&
          booking.check_out_date >= today &&
          booking.status !== "Cancelled"
        );
      }
      if (status === "past") {
        return booking.check_out_date < today || booking.status === "Checked Out";
      }
      return booking.status.toLowerCase() === status.toLowerCase();
    });
  }

  if (search) {
    const term = String(search).toLowerCase();
    bookings = bookings.filter((booking) => {
      return (
        String(booking.id).includes(term) ||
        booking.guest?.name?.toLowerCase().includes(term) ||
        booking.guest?.email?.toLowerCase().includes(term) ||
        booking.room?.room_number?.toLowerCase().includes(term)
      );
    });
  }

  return bookings;
}

export function updateBooking(bookingId, updates) {
  const index = state.bookings.findIndex((entry) => entry.id === Number(bookingId));
  if (index === -1) {
    return null;
  }

  state.bookings[index] = { ...state.bookings[index], ...updates };
  return getBookingById(bookingId);
}

export function updateRoomStatus(roomId, status) {
  const index = state.rooms.findIndex((entry) => entry.id === Number(roomId));
  if (index === -1) {
    return null;
  }

  state.rooms[index] = { ...state.rooms[index], status };
  return state.rooms[index];
}

export function getServices() {
  return [...state.services];
}

export function cancelBooking(bookingId) {
  return updateBooking(bookingId, { status: "Cancelled" });
}

export function deleteGuestIfUnused(guestId) {
  const hasOtherBookings = state.bookings.some(
    (booking) => booking.guest_id === guestId && booking.status !== "Cancelled"
  );

  if (hasOtherBookings) {
    return;
  }

  state.guests = state.guests.filter((guest) => guest.id !== Number(guestId));
}

export function updateGuest(guestId, updates) {
  const index = state.guests.findIndex((guest) => guest.id === Number(guestId));
  if (index === -1) {
    return null;
  }

  state.guests[index] = { ...state.guests[index], ...updates };
  return state.guests[index];
}

export function updatePayment(paymentId, updates) {
  const index = state.payments.findIndex((payment) => payment.id === Number(paymentId));
  if (index === -1) {
    return null;
  }

  state.payments[index] = { ...state.payments[index], ...updates };
  return state.payments[index];
}
