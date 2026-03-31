import { useMemo, useState } from "react";

function ManualBookingForm({ rooms, onCreate, saving }) {
  const [form, setForm] = useState({
    roomId: "",
    checkInDate: "",
    checkOutDate: "",
    totalAmount: "",
    paymentStatus: "Pending",
    guestName: "",
    guestEmail: "",
    guestPhone: "",
    guestId: "",
    specialRequests: "",
  });

  const selectedRoom = useMemo(
    () => rooms.find((room) => room.id === Number(form.roomId)),
    [form.roomId, rooms]
  );

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  return (
    <form
      className="grid gap-4 rounded-[2rem] border border-pine/10 bg-white p-6 shadow-soft"
      onSubmit={(event) => {
        event.preventDefault();
        onCreate({
          roomId: Number(form.roomId),
          checkInDate: form.checkInDate,
          checkOutDate: form.checkOutDate,
          totalAmount: Number(form.totalAmount || selectedRoom?.price_per_night || 0),
          paymentStatus: form.paymentStatus,
          specialRequests: form.specialRequests,
          guest: {
            name: form.guestName,
            email: form.guestEmail,
            phone: form.guestPhone,
            id_number: form.guestId,
          },
        });
      }}
    >
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-pine/50">Walk-in reservation</p>
        <h3 className="mt-2 font-display text-3xl text-pine">Create manual booking</h3>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <select
          className="rounded-2xl border border-pine/10 bg-mist px-4 py-3"
          value={form.roomId}
          onChange={(event) => updateField("roomId", event.target.value)}
          required
        >
          <option value="">Select room</option>
          {rooms.map((room) => (
            <option key={room.id} value={room.id}>
              {room.room_number} - {room.type}
            </option>
          ))}
        </select>
        <select
          className="rounded-2xl border border-pine/10 bg-mist px-4 py-3"
          value={form.paymentStatus}
          onChange={(event) => updateField("paymentStatus", event.target.value)}
        >
          {["Pending", "Paid"].map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
        <input
          className="rounded-2xl border border-pine/10 bg-mist px-4 py-3"
          type="date"
          value={form.checkInDate}
          onChange={(event) => updateField("checkInDate", event.target.value)}
          required
        />
        <input
          className="rounded-2xl border border-pine/10 bg-mist px-4 py-3"
          type="date"
          value={form.checkOutDate}
          onChange={(event) => updateField("checkOutDate", event.target.value)}
          required
        />
        <input
          className="rounded-2xl border border-pine/10 bg-mist px-4 py-3"
          value={form.totalAmount}
          onChange={(event) => updateField("totalAmount", event.target.value)}
          placeholder={selectedRoom ? `Default KES ${selectedRoom.price_per_night}` : "Total amount"}
        />
        <input
          className="rounded-2xl border border-pine/10 bg-mist px-4 py-3"
          value={form.guestName}
          onChange={(event) => updateField("guestName", event.target.value)}
          placeholder="Guest name"
          required
        />
        <input
          className="rounded-2xl border border-pine/10 bg-mist px-4 py-3"
          value={form.guestEmail}
          onChange={(event) => updateField("guestEmail", event.target.value)}
          placeholder="Guest email"
          type="email"
          required
        />
        <input
          className="rounded-2xl border border-pine/10 bg-mist px-4 py-3"
          value={form.guestPhone}
          onChange={(event) => updateField("guestPhone", event.target.value)}
          placeholder="Phone number"
          required
        />
        <input
          className="rounded-2xl border border-pine/10 bg-mist px-4 py-3"
          value={form.guestId}
          onChange={(event) => updateField("guestId", event.target.value)}
          placeholder="ID / passport"
          required
        />
      </div>
      <textarea
        className="min-h-28 rounded-2xl border border-pine/10 bg-mist px-4 py-3"
        value={form.specialRequests}
        onChange={(event) => updateField("specialRequests", event.target.value)}
        placeholder="Special requests"
      />
      <button
        className="rounded-full bg-ember px-5 py-3 text-sm font-medium text-white"
        type="submit"
        disabled={saving}
      >
        {saving ? "Creating..." : "Create booking"}
      </button>
    </form>
  );
}

export default ManualBookingForm;
