import { useEffect, useMemo, useState } from "react";

const initialGuest = {
  name: "",
  email: "",
  phone: "",
  idNumber: "",
  specialRequests: "",
  paymentMethod: "card",
};

function BookingFlow({
  filters,
  bookingType,
  selectedRoom,
  selectedConferenceHalls,
  onCreateBooking,
  isSubmitting,
  bookingError,
}) {
  const [step, setStep] = useState(1);
  const [guest, setGuest] = useState(initialGuest);
  const [stepError, setStepError] = useState("");

  const nights = useMemo(() => {
    if (!filters.startDate || !filters.endDate) {
      return 0;
    }

    const start = new Date(filters.startDate);
    const end = new Date(filters.endDate);
    const difference = Math.ceil((end - start) / (1000 * 60 * 60 * 24));
    return difference > 0 ? difference : 0;
  }, [filters.endDate, filters.startDate]);

  const hallTotal = selectedConferenceHalls.reduce(
    (sum, hall) => sum + Number(hall.price || 0),
    0
  );
  const stayTotal = selectedRoom ? selectedRoom.price_per_night * nights : 0;
  const total = stayTotal + hallTotal;
  const guestDetailsComplete =
    guest.name.trim() &&
    guest.email.trim() &&
    guest.phone.trim() &&
    guest.idNumber.trim();

  const updateGuest = (field, value) => {
    setGuest((current) => ({ ...current, [field]: value }));
  };

  useEffect(() => {
    if (step > 1 && nights < 1) {
      setStep(1);
    }
  }, [nights, step]);

  useEffect(() => {
    if (step > 2 && bookingType !== "conference" && !selectedRoom) {
      setStep(2);
    }
  }, [bookingType, selectedRoom, step]);

  const moveNext = () => {
    if (step === 1 && (!filters.startDate || !filters.endDate || nights < 1)) {
      setStepError("Choose a valid check-in and check-out date before continuing.");
      return;
    }
    if (step === 2 && bookingType !== "conference" && !selectedRoom) {
      setStepError("Select a room before continuing to guest details.");
      return;
    }
    if (
      step === 2 &&
      (bookingType === "conference" || bookingType === "stay+conference") &&
      selectedConferenceHalls.length === 0
    ) {
      setStepError("Select at least one conference hall before continuing.");
      return;
    }
    setStepError("");
    setStep((current) => Math.min(current + 1, 3));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (nights < 1) {
      setStepError("Choose valid event dates before confirming the booking.");
      return;
    }

    if (bookingType !== "conference" && !selectedRoom) {
      setStepError("Choose a room before confirming the booking.");
      return;
    }

    if (
      (bookingType === "conference" || bookingType === "stay+conference") &&
      selectedConferenceHalls.length === 0
    ) {
      setStepError("Select at least one conference hall before confirming the booking.");
      return;
    }

    if (!guestDetailsComplete) {
      setStepError("Complete all guest details before confirming the booking.");
      return;
    }

    setStepError("");
    await onCreateBooking({
      bookingType,
      roomId: selectedRoom?.id,
      conferenceHallIds: selectedConferenceHalls.map((hall) => hall.id),
      checkInDate: filters.startDate,
      checkOutDate: filters.endDate,
      guest: {
        name: guest.name,
        email: guest.email,
        phone: guest.phone,
        id_number: guest.idNumber,
      },
      specialRequests: guest.specialRequests,
      paymentMethod: guest.paymentMethod,
      totalAmount: total,
    });
  };

  return (
    <section className="animate-fade-up rounded-[2rem] border border-pine/10 bg-gradient-to-br from-forest via-pine to-[#24483f] p-6 text-white shadow-float">
      <div className="mb-6 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.26em] text-gold">Booking</p>
          <h2 className="font-display text-3xl sm:text-4xl">Reserve your event or stay</h2>
        </div>
        <div className="flex gap-2">
          {[1, 2, 3].map((item) => (
            <span
              key={item}
              className={`flex h-10 w-10 items-center justify-center rounded-full border text-sm ${
                step >= item
                  ? "border-ember bg-ember text-white shadow-soft"
                  : "border-white/10 bg-white/10 text-white/60"
              }`}
            >
              {item}
            </span>
          ))}
        </div>
      </div>

      <div className="space-y-6">
        {step === 1 ? (
          <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
            <p className="text-lg font-medium">1. Confirm stay dates</p>
            <p className="mt-2 text-sm leading-6 text-white/75">
              Select a valid date range above for your stay, conference, or combined booking.
            </p>
            <div className="mt-4 flex flex-wrap gap-3 text-sm">
              <span className="rounded-full bg-white/10 px-4 py-2">
                Check-in: {filters.startDate || "Not selected"}
              </span>
              <span className="rounded-full bg-white/10 px-4 py-2">
                Check-out: {filters.endDate || "Not selected"}
              </span>
              <span className="rounded-full bg-ember/80 px-4 py-2">
                Nights: {nights}
              </span>
            </div>
          </div>
        ) : null}

        {step === 2 ? (
          <div className="rounded-3xl border border-white/10 bg-white/10 p-5 backdrop-blur-sm">
            <p className="text-lg font-medium">2. Review selection</p>
            {selectedRoom ? (
              <div className="mt-4 space-y-2 text-sm leading-6 text-white/80">
                <p>{selectedRoom.type}</p>
                <p>Room number: {selectedRoom.room_number}</p>
                <p>Nightly rate: KES {selectedRoom.price_per_night}</p>
              </div>
            ) : bookingType === "conference" ? (
              <p className="mt-4 text-sm text-white/80">
                Conference-only booking selected. No guest room is required.
              </p>
            ) : (
              <p className="mt-4 text-sm text-white/80">Pick a room from the catalog before continuing.</p>
            )}
            {selectedConferenceHalls.length ? (
              <div className="mt-4 space-y-2 text-sm leading-6 text-white/80">
                <p className="text-white">Conference halls:</p>
                {selectedConferenceHalls.map((hall) => (
                  <p key={hall.id}>
                    {hall.name} - KES {hall.price}
                  </p>
                ))}
              </div>
            ) : null}
            <p className="mt-4 text-sm font-medium text-gold">Total: KES {total}</p>
          </div>
        ) : null}

        {step === 3 ? (
          <form className="grid gap-4" onSubmit={handleSubmit}>
            <p className="text-lg font-medium">3. Guest and payment details</p>
            <div className="grid gap-4 md:grid-cols-2">
              <input
                className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 placeholder:text-white/45 hover:-translate-y-0.5 hover:border-gold/60 focus:border-gold"
                placeholder="Full name"
                value={guest.name}
                onChange={(event) => updateGuest("name", event.target.value)}
                required
              />
              <input
                className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 placeholder:text-white/45 hover:-translate-y-0.5 hover:border-gold/60 focus:border-gold"
                placeholder="Email address"
                type="email"
                value={guest.email}
                onChange={(event) => updateGuest("email", event.target.value)}
                required
              />
              <input
                className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 placeholder:text-white/45 hover:-translate-y-0.5 hover:border-gold/60 focus:border-gold"
                placeholder="Phone number"
                value={guest.phone}
                onChange={(event) => updateGuest("phone", event.target.value)}
                required
              />
              <input
                className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 placeholder:text-white/45 hover:-translate-y-0.5 hover:border-gold/60 focus:border-gold"
                placeholder="National ID / Passport"
                value={guest.idNumber}
                onChange={(event) => updateGuest("idNumber", event.target.value)}
                required
              />
            </div>
            <select
              className="rounded-2xl border border-white/15 bg-white/10 px-4 py-3 hover:-translate-y-0.5 hover:border-gold/60 focus:border-gold"
              value={guest.paymentMethod}
              onChange={(event) => updateGuest("paymentMethod", event.target.value)}
            >
              <option value="card">Stripe / Card</option>
              <option value="paypal">PayPal</option>
              <option value="mpesa">M-Pesa STK Push</option>
            </select>
            <textarea
              className="min-h-32 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 placeholder:text-white/45 hover:-translate-y-0.5 hover:border-gold/60 focus:border-gold"
              placeholder="Special requests"
              value={guest.specialRequests}
              onChange={(event) => updateGuest("specialRequests", event.target.value)}
            />
            <div className="rounded-3xl border border-white/10 bg-white/10 p-4 text-sm leading-6 text-white/80">
              Booking total: <strong>KES {total}</strong>
            </div>
            {stepError ? (
              <p className="rounded-2xl bg-amber-100 px-4 py-3 text-sm text-red-700">
                {stepError}
              </p>
            ) : null}
            {bookingError ? (
              <p className="rounded-2xl bg-amber-100 px-4 py-3 text-sm text-red-700">
                {bookingError}
              </p>
            ) : null}
            <button
              className="luxury-button-accent disabled:cursor-not-allowed disabled:opacity-60"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Processing booking..." : "Confirm booking"}
            </button>
          </form>
        ) : null}

        <div className="flex flex-wrap gap-3">
          {step < 3 && stepError ? (
            <p className="w-full rounded-2xl bg-amber-100 px-4 py-3 text-sm text-red-700">
              {stepError}
            </p>
          ) : null}
          {step > 1 ? (
            <button
              type="button"
              onClick={() => {
                setStepError("");
                setStep((current) => current - 1);
              }}
              className="rounded-full border border-white/20 px-5 py-3 text-sm hover:-translate-y-0.5 hover:bg-white/10"
            >
              Back
            </button>
          ) : null}
          {step < 3 ? (
            <button
              type="button"
              onClick={moveNext}
              className="rounded-full bg-white px-5 py-3 text-sm font-medium text-pine shadow-soft hover:-translate-y-0.5 hover:bg-sand"
            >
              Continue
            </button>
          ) : null}
        </div>
      </div>
    </section>
  );
}

export default BookingFlow;
