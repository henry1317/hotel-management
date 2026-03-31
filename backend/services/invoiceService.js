import PDFDocument from "pdfkit";
import { createInvoice, getBookingById, getInvoiceByBookingId } from "../models/hotelRepository.js";

export function ensureInvoice(bookingId) {
  const existing = getInvoiceByBookingId(bookingId);
  if (existing) {
    return existing;
  }

  const booking = getBookingById(bookingId);
  const items = [];

  if (booking.room) {
    items.push({
      name: `${booking.room.type} stay`,
      quantity: 1,
      amount: booking.total_amount - (booking.conferenceHalls || []).reduce(
        (sum, hall) => sum + Number(hall.price || 0),
        0
      ),
    });
  }

  (booking.conferenceHalls || []).forEach((hall) => {
    items.push({
      name: hall.name,
      quantity: 1,
      amount: hall.price,
    });
  });

  return createInvoice({
    booking_id: booking.id,
    items,
    total: booking.total_amount,
  });
}

export function generateInvoicePdf(booking) {
  return new Promise((resolve) => {
    const doc = new PDFDocument({ margin: 50 });
    const chunks = [];

    doc.on("data", (chunk) => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));

    doc.fontSize(22).text("Lake Naivasha Resort", { align: "center" });
    doc.moveDown();
    doc.fontSize(14).text(`Invoice for Booking #${booking.id}`);
    doc.text(`Guest: ${booking.guest.name}`);
    doc.text(`Email: ${booking.guest.email}`);
    doc.text(`Booking type: ${booking.booking_type || "stay"}`);
    if (booking.room) {
      doc.text(`Room: ${booking.room.type} (${booking.room.room_number})`);
    }
    if (booking.conferenceHalls?.length) {
      doc.text(
        `Conference halls: ${booking.conferenceHalls.map((hall) => hall.name).join(", ")}`
      );
    }
    doc.text(`Check-in / event start: ${booking.check_in_date}`);
    doc.text(`Check-out / event end: ${booking.check_out_date}`);
    doc.text(`Booking status: ${booking.status}`);
    doc.text(`Payment status: ${booking.payment_status}`);
    doc.moveDown();
    doc.fontSize(16).text("Charges");
    if (booking.room) {
      const hallTotal = (booking.conferenceHalls || []).reduce(
        (sum, hall) => sum + Number(hall.price || 0),
        0
      );
      doc.fontSize(12).text(`Accommodation total: KES ${booking.total_amount - hallTotal}`);
    }
    (booking.conferenceHalls || []).forEach((hall) => {
      doc.fontSize(12).text(`${hall.name}: KES ${hall.price}`);
    });
    doc.fontSize(12).text(`Grand total: KES ${booking.total_amount}`);
    doc.moveDown();
    doc.text(`Generated at: ${new Date().toLocaleString("en-KE")}`);
    doc.end();
  });
}
