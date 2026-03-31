import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { getBookingById, initiateMpesaStkPush, processPayment } from "../services/api";

function PaymentPage() {
  const { bookingId } = useParams();
  const navigate = useNavigate();
  const { state } = useLocation();
  const [booking, setBooking] = useState(state?.booking || null);
  const [invoiceUrl, setInvoiceUrl] = useState(state?.invoiceUrl || "");
  const [form, setForm] = useState({
    paymentMethod: state?.booking?.payment_method || "card",
    cardholderName: state?.booking?.guest?.name || "",
    email: state?.booking?.guest?.email || "",
    phoneNumber: "0742607765",
  });
  const [processing, setProcessing] = useState(false);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");

  useEffect(() => {
    const loadBooking = async () => {
      const { data } = await getBookingById(bookingId);
      setBooking(data.booking);
      setInvoiceUrl(data.invoiceUrl);
      setForm((current) => ({
        ...current,
        paymentMethod: data.booking.payment_method || current.paymentMethod,
        cardholderName: data.booking.guest?.name || current.cardholderName,
        email: data.booking.guest?.email || current.email,
        phoneNumber: data.booking.guest?.phone || current.phoneNumber,
      }));
    };

    loadBooking().catch(() => {
      setError("Unable to load booking for payment.");
    });
  }, [bookingId]);

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const handlePayment = async (event) => {
    event.preventDefault();

    try {
      setProcessing(true);
      setError("");
      setNotice("");
      let data;

      if (form.paymentMethod === "mpesa") {
        const response = await initiateMpesaStkPush({
          bookingId,
          phoneNumber: form.phoneNumber,
        });
        data = response.data;
        setNotice(data.stk.customerMessage || "STK push sent to your phone.");
      } else {
        const response = await processPayment({
          bookingId,
          amount: booking.total_amount,
          paymentMethod: form.paymentMethod,
          cardholderName: form.cardholderName,
          email: form.email,
        });
        data = response.data;
      }

      navigate(`/confirmation/${bookingId}`, {
        state: {
          booking: data.booking,
          invoiceUrl,
          payment: data.payment,
          gatewayReceipt: data.gatewayReceipt,
        },
      });
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Payment could not be completed.");
    } finally {
      setProcessing(false);
    }
  };

  if (!booking) {
    return (
      <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-pine/10 bg-white p-8 shadow-soft">
          <p className="text-sm text-pine/70">Loading booking...</p>
          {error ? <p className="mt-4 text-sm text-red-700">{error}</p> : null}
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[0.9fr,1.1fr] lg:px-8">
      <section className="rounded-[2rem] border border-pine/10 bg-white p-8 shadow-soft">
        <p className="text-sm uppercase tracking-[0.2em] text-ember">Checkout</p>
        <h1 className="mt-4 font-display text-5xl text-pine">Complete payment</h1>
        <div className="mt-8 space-y-4 text-sm leading-7 text-pine/75">
          <p>Booking reference: #{booking.id}</p>
          <p>Booking type: {booking.booking_type || "stay"}</p>
          <p>Guest: {booking.guest?.name}</p>
          {booking.room ? <p>Room: {booking.room?.type}</p> : null}
          {booking.conferenceHalls?.length ? (
            <p>Conference halls: {booking.conferenceHalls.map((hall) => hall.name).join(", ")}</p>
          ) : null}
          <p>
            Dates: {booking.check_in_date} to {booking.check_out_date}
          </p>
          <p className="text-lg font-semibold text-pine">Amount due: KES {booking.total_amount}</p>
        </div>
        {invoiceUrl ? (
          <a
            className="mt-8 inline-flex rounded-full bg-mist px-5 py-3 text-sm font-medium text-pine"
            href={invoiceUrl}
            target="_blank"
            rel="noreferrer"
          >
            Preview invoice PDF
          </a>
        ) : null}
      </section>

      <form className="grid gap-4 rounded-[2rem] border border-pine/10 bg-pine p-8 text-white shadow-soft" onSubmit={handlePayment}>
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-white/60">Payment method</p>
          <h2 className="mt-3 font-display text-4xl">Secure guest checkout</h2>
        </div>
        <select
          className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3"
          value={form.paymentMethod}
          onChange={(event) => updateField("paymentMethod", event.target.value)}
        >
            <option value="card">Stripe / Card</option>
            <option value="paypal">PayPal</option>
            <option value="mpesa">M-Pesa STK Push</option>
          </select>
        {form.paymentMethod === "mpesa" ? (
          <input
            className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 placeholder:text-white/45"
            value={form.phoneNumber}
            onChange={(event) => updateField("phoneNumber", event.target.value)}
            placeholder="M-Pesa number"
            required
          />
        ) : (
          <input
            className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 placeholder:text-white/45"
            value={form.cardholderName}
            onChange={(event) => updateField("cardholderName", event.target.value)}
            placeholder="Cardholder or payer name"
            required
          />
        )}
        <input
          className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 placeholder:text-white/45"
          value={form.email}
          onChange={(event) => updateField("email", event.target.value)}
          placeholder="Receipt email"
          type="email"
          required
        />
        <div className="rounded-3xl bg-white/10 p-5 text-sm leading-7 text-white/80">
          {form.paymentMethod === "mpesa"
            ? "An STK push will be sent to the phone number above. When Daraja credentials are not configured, the app falls back to a mock success path for local development."
            : "This implementation completes payment through a resort-side mock gateway abstraction so the end-to-end booking flow works now. Stripe and PayPal live SDK wiring can be swapped in later without changing the page flow."}
        </div>
        {notice ? <p className="rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-800">{notice}</p> : null}
        {error ? <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : null}
        <button
          className="rounded-full bg-ember px-5 py-3 text-sm font-medium text-white"
          type="submit"
          disabled={processing}
        >
          {processing
            ? form.paymentMethod === "mpesa"
              ? "Sending STK push..."
              : "Processing payment..."
            : form.paymentMethod === "mpesa"
              ? `Send STK Push for KES ${booking.total_amount}`
              : `Pay KES ${booking.total_amount}`}
        </button>
      </form>
    </div>
  );
}

export default PaymentPage;
