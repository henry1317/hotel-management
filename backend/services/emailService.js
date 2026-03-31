import nodemailer from "nodemailer";

function createTransport() {
  if (
    process.env.SMTP_HOST &&
    process.env.SMTP_PORT &&
    process.env.SMTP_USER &&
    process.env.SMTP_PASS
  ) {
    return nodemailer.createTransport({
      host: process.env.SMTP_HOST,
      port: Number(process.env.SMTP_PORT),
      secure: Number(process.env.SMTP_PORT) === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_PASS,
      },
    });
  }

  return nodemailer.createTransport({
    jsonTransport: true,
  });
}

export async function sendBookingConfirmation(booking) {
  const transport = createTransport();

  await transport.sendMail({
    from: process.env.MAIL_FROM || "reservations@lakenaivasharesort.com",
    to: booking.guest.email,
    subject: `Booking Confirmation #${booking.id}`,
    text: `Your stay at Lake Naivasha Resort is confirmed from ${booking.check_in_date} to ${booking.check_out_date}.`,
  });
}
