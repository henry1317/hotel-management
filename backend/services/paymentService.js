export function createGatewayReceipt({ booking, amount, paymentMethod }) {
  const channel = paymentMethod === "paypal" ? "PayPal" : "Stripe";

  return {
    provider: channel,
    status: "succeeded",
    amount,
    reference: `${channel.toUpperCase().slice(0, 3)}-${Date.now()}`,
    message: `Payment accepted through ${channel}.`,
    bookingId: booking.id,
  };
}
