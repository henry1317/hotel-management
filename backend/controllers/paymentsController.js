import {
  createPayment,
  getBookingById,
  getPaymentByTransactionId,
  updatePayment,
  updateBooking,
} from "../models/hotelRepository.js";
import { initiateStkPush, normalizeMpesaPhone } from "../services/mpesaService.js";
import { createGatewayReceipt } from "../services/paymentService.js";

export function createNewPayment(request, response) {
  const { bookingId, amount, paymentMethod, cardholderName } = request.body;

  if (!bookingId || !amount || !paymentMethod) {
    return response.status(400).json({ message: "Missing payment details." });
  }

  const booking = getBookingById(bookingId);

  if (!booking) {
    return response.status(404).json({ message: "Booking not found." });
  }

  if (booking.payment_status === "Paid") {
    return response.status(409).json({ message: "Booking has already been paid." });
  }

  if (Number(amount) < Number(booking.total_amount)) {
    return response.status(400).json({ message: "Full payment amount is required." });
  }

  const gatewayReceipt = createGatewayReceipt({
    booking,
    amount: Number(amount),
    paymentMethod,
  });

  const payment = createPayment({
    booking_id: Number(bookingId),
    amount: Number(amount),
    payment_method: paymentMethod,
    transaction_id: gatewayReceipt.reference,
    cardholder_name: cardholderName || "",
    status: "Completed",
  });

  const updatedBooking = updateBooking(bookingId, { payment_status: "Paid" });
  return response.status(201).json({ payment, booking: updatedBooking, gatewayReceipt });
}

export async function initiateMpesaPayment(request, response, next) {
  try {
    const { bookingId, phoneNumber } = request.body;
    const booking = getBookingById(bookingId);

    if (!booking) {
      return response.status(404).json({ message: "Booking not found." });
    }

    if (booking.payment_status === "Paid") {
      return response.status(409).json({ message: "Booking has already been paid." });
    }

    const stkResponse = await initiateStkPush({
      booking,
      amount: booking.total_amount,
      phoneNumber,
    });

    const payment = createPayment({
      booking_id: booking.id,
      amount: Number(booking.total_amount),
      payment_method: "mpesa",
      transaction_id: stkResponse.checkoutRequestId,
      merchant_request_id: stkResponse.merchantRequestId,
      phone_number: stkResponse.normalizedPhone,
      status: stkResponse.mock ? "Completed" : "Pending",
    });

    const updatedBooking = updateBooking(booking.id, {
      payment_status: stkResponse.mock ? "Paid" : "Pending",
      payment_method: "mpesa",
    });

    if (stkResponse.mock) {
      updatePayment(payment.id, {
        mpesa_receipt_number: `MOCKRCPT${Date.now()}`,
        result_code: 0,
        result_desc: "Mock STK push auto-completed.",
      });
    }

    return response.status(201).json({
      payment: getPaymentByTransactionId(stkResponse.checkoutRequestId),
      booking: updatedBooking,
      stk: stkResponse,
    });
  } catch (error) {
    return next(error);
  }
}

export function handleMpesaCallback(request, response) {
  const callback = request.body?.Body?.stkCallback;

  if (!callback?.CheckoutRequestID) {
    return response.status(400).json({ message: "Invalid M-Pesa callback payload." });
  }

  const payment = getPaymentByTransactionId(callback.CheckoutRequestID);

  if (!payment) {
    return response.status(404).json({ message: "Payment not found for callback." });
  }

  const metadata = callback.CallbackMetadata?.Item || [];
  const receiptItem = metadata.find((item) => item.Name === "MpesaReceiptNumber");

  updatePayment(payment.id, {
    result_code: callback.ResultCode,
    result_desc: callback.ResultDesc,
    mpesa_receipt_number: receiptItem?.Value || "",
    status: callback.ResultCode === 0 ? "Completed" : "Failed",
  });

  updateBooking(payment.booking_id, {
    payment_status: callback.ResultCode === 0 ? "Paid" : "Failed",
  });

  return response.json({ ResultCode: 0, ResultDesc: "Accepted" });
}
