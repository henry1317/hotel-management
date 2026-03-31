import { useEffect, useState } from "react";

function AdminReservationEditor({ booking, onSave, saving }) {
  const [form, setForm] = useState(null);

  useEffect(() => {
    if (booking) {
      setForm({
        check_in_date: booking.check_in_date,
        check_out_date: booking.check_out_date,
        status: booking.status,
        payment_status: booking.payment_status,
        special_requests: booking.special_requests || "",
        guest: {
          name: booking.guest?.name || "",
          email: booking.guest?.email || "",
          phone: booking.guest?.phone || "",
          id_number: booking.guest?.id_number || "",
        },
      });
    }
  }, [booking]);

  if (!booking || !form) {
    return (
      <div className="rounded-[2rem] border border-dashed border-pine/20 bg-white/60 p-6 text-sm text-pine/60">
        Select a reservation to edit guest details, dates, booking status, or payment state.
      </div>
    );
  }

  const updateField = (field, value) => {
    setForm((current) => ({ ...current, [field]: value }));
  };

  const updateGuest = (field, value) => {
    setForm((current) => ({
      ...current,
      guest: { ...current.guest, [field]: value },
    }));
  };

  return (
    <form
      className="grid gap-4 rounded-[2rem] border border-pine/10 bg-white p-6 shadow-soft"
      onSubmit={(event) => {
        event.preventDefault();
        onSave(booking.id, form);
      }}
    >
      <div>
        <p className="text-sm uppercase tracking-[0.2em] text-pine/50">Reservation editor</p>
        <h3 className="mt-2 font-display text-3xl text-pine">Booking #{booking.id}</h3>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        <input
          className="rounded-2xl border border-pine/10 bg-mist px-4 py-3"
          type="date"
          value={form.check_in_date}
          onChange={(event) => updateField("check_in_date", event.target.value)}
        />
        <input
          className="rounded-2xl border border-pine/10 bg-mist px-4 py-3"
          type="date"
          value={form.check_out_date}
          onChange={(event) => updateField("check_out_date", event.target.value)}
        />
        <select
          className="rounded-2xl border border-pine/10 bg-mist px-4 py-3"
          value={form.status}
          onChange={(event) => updateField("status", event.target.value)}
        >
          {["Confirmed", "Checked In", "Checked Out", "Cancelled"].map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
        <select
          className="rounded-2xl border border-pine/10 bg-mist px-4 py-3"
          value={form.payment_status}
          onChange={(event) => updateField("payment_status", event.target.value)}
        >
          {["Pending", "Paid", "Refunded"].map((value) => (
            <option key={value} value={value}>
              {value}
            </option>
          ))}
        </select>
        <input
          className="rounded-2xl border border-pine/10 bg-mist px-4 py-3"
          value={form.guest.name}
          onChange={(event) => updateGuest("name", event.target.value)}
          placeholder="Guest name"
        />
        <input
          className="rounded-2xl border border-pine/10 bg-mist px-4 py-3"
          value={form.guest.email}
          onChange={(event) => updateGuest("email", event.target.value)}
          placeholder="Guest email"
        />
        <input
          className="rounded-2xl border border-pine/10 bg-mist px-4 py-3"
          value={form.guest.phone}
          onChange={(event) => updateGuest("phone", event.target.value)}
          placeholder="Phone"
        />
        <input
          className="rounded-2xl border border-pine/10 bg-mist px-4 py-3"
          value={form.guest.id_number}
          onChange={(event) => updateGuest("id_number", event.target.value)}
          placeholder="ID number"
        />
      </div>
      <textarea
        className="min-h-28 rounded-2xl border border-pine/10 bg-mist px-4 py-3"
        value={form.special_requests}
        onChange={(event) => updateField("special_requests", event.target.value)}
        placeholder="Special requests"
      />
      <button
        className="rounded-full bg-pine px-5 py-3 text-sm font-medium text-white"
        type="submit"
        disabled={saving}
      >
        {saving ? "Saving..." : "Save changes"}
      </button>
    </form>
  );
}

export default AdminReservationEditor;
