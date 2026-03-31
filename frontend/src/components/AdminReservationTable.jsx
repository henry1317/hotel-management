function AdminReservationTable({
  bookings,
  onStatusAction,
  onCancel,
  onSelect,
  selectedBookingId,
}) {
  return (
    <div className="overflow-hidden rounded-[2rem] border border-pine/10 bg-white shadow-soft">
      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-mist text-pine/60">
            <tr>
              <th className="px-5 py-4">Booking</th>
              <th className="px-5 py-4">Guest</th>
              <th className="px-5 py-4">Stay</th>
              <th className="px-5 py-4">Status</th>
              <th className="px-5 py-4">Payment</th>
              <th className="px-5 py-4">Actions</th>
            </tr>
          </thead>
          <tbody>
            {bookings.map((booking) => (
              <tr
                key={booking.id}
                className={`border-t border-pine/10 ${
                  selectedBookingId === booking.id ? "bg-sand/30" : "bg-white"
                }`}
              >
                <td className="px-5 py-4">
                  <button className="text-left" type="button" onClick={() => onSelect(booking)}>
                    <p className="font-semibold text-pine">#{booking.id}</p>
                    <p className="text-pine/60">{booking.room?.room_number}</p>
                  </button>
                </td>
                <td className="px-5 py-4">
                  <p className="font-medium text-pine">{booking.guest?.name}</p>
                  <p className="text-pine/60">{booking.guest?.email}</p>
                </td>
                <td className="px-5 py-4 text-pine/70">
                  <p>{booking.check_in_date}</p>
                  <p>{booking.check_out_date}</p>
                </td>
                <td className="px-5 py-4 text-pine">{booking.status}</td>
                <td className="px-5 py-4 text-pine">{booking.payment_status}</td>
                <td className="px-5 py-4">
                  <div className="flex flex-wrap gap-2">
                    <button
                      className="rounded-full bg-pine px-3 py-2 text-xs font-medium text-white"
                      type="button"
                      onClick={() => onStatusAction("checkin", booking)}
                    >
                      Check in
                    </button>
                    <button
                      className="rounded-full bg-ember px-3 py-2 text-xs font-medium text-white"
                      type="button"
                      onClick={() => onStatusAction("checkout", booking)}
                    >
                      Check out
                    </button>
                    <button
                      className="rounded-full border border-red-200 px-3 py-2 text-xs font-medium text-red-700"
                      type="button"
                      onClick={() => onCancel(booking.id)}
                    >
                      Cancel
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default AdminReservationTable;
