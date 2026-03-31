import { getBookingById } from "../models/hotelRepository.js";
import { ensureInvoice, generateInvoicePdf } from "../services/invoiceService.js";

export async function getInvoice(request, response) {
  const booking = getBookingById(request.params.bookingId);

  if (!booking) {
    return response.status(404).json({ message: "Booking not found." });
  }

  ensureInvoice(booking.id);
  const pdfBuffer = await generateInvoicePdf(booking);

  response.setHeader("Content-Type", "application/pdf");
  response.setHeader(
    "Content-Disposition",
    `attachment; filename="booking-${booking.id}-invoice.pdf"`
  );

  return response.send(pdfBuffer);
}
