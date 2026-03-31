import { useEffect, useState } from "react";
import { useLocation, useParams } from "react-router-dom";
import { getBookingById } from "../services/api";

function ConfirmationPage() {
  const { bookingId } = useParams();
  const { state } = useLocation();
  const [booking, setBooking] = useState(state?.booking || null);
  const [invoiceUrl, setInvoiceUrl] = useState(state?.invoiceUrl || "");
  const [loading, setLoading] = useState(!state?.booking);

  useEffect(() => {
    if (state?.booking) {
      return;
    }

    const loadBooking = async () => {
      const { data } = await getBookingById(bookingId);
      setBooking(data.booking);
      setInvoiceUrl(data.invoiceUrl);
    };

    loadBooking().finally(() => setLoading(false));
  }, [bookingId, state?.booking]);

  if (loading) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-pine/10 bg-white p-8 shadow-soft">
          <p className="text-sm text-pine/70">Loading confirmation...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="rounded-[2rem] border border-pine/10 bg-white p-8 shadow-soft">
        <p className="text-sm uppercase tracking-[0.2em] text-ember">Booking confirmed</p>
        <h1 className="mt-4 font-display text-5xl text-pine">
          {(booking?.booking_type || "stay") === "conference"
            ? "Your conference booking is confirmed."
            : "Your booking is reserved."}
        </h1>
        <p className="mt-4 text-lg leading-8 text-pine/75">
          Booking reference: <strong>{booking?.id || bookingId}</strong>
        </p>
        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-3xl bg-mist p-5">
            <p className="text-sm uppercase tracking-[0.2em] text-pine/50">Guest</p>
            <p className="mt-3 text-lg text-pine">{booking?.guest?.name || "Guest details captured"}</p>
            <p className="text-sm text-pine/70">{booking?.guest?.email}</p>
          </div>
          <div className="rounded-3xl bg-mist p-5">
            <p className="text-sm uppercase tracking-[0.2em] text-pine/50">Amount</p>
            <p className="mt-3 text-lg text-pine">KES {booking?.total_amount}</p>
            <p className="text-sm text-pine/70">Payment status: {booking?.payment_status}</p>
          </div>
        </div>
        <div className="mt-4 rounded-3xl bg-sand/40 p-5 text-sm leading-7 text-pine/75">
          Booking type: {booking?.booking_type || "stay"}<br />
          {booking?.room ? (
            <>
              Room: {booking.room.type} ({booking.room.room_number})<br />
            </>
          ) : null}
          {booking?.conferenceHalls?.length ? (
            <>
              Conference halls: {booking.conferenceHalls.map((hall) => hall.name).join(", ")}
              <br />
            </>
          ) : null}
          Dates: {booking?.check_in_date} to {booking?.check_out_date}
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          {invoiceUrl ? (
            <a
              className="rounded-full bg-pine px-5 py-3 text-sm font-medium text-white"
              href={invoiceUrl}
              target="_blank"
              rel="noreferrer"
            >
              Download invoice PDF
            </a>
          ) : null}
          <a className="rounded-full bg-ember px-5 py-3 text-sm font-medium text-white" href="/">
            Book another stay
          </a>
        </div>
      </div>
    </div>
  );
}

export default ConfirmationPage;
