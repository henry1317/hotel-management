import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AdminReservationEditor from "../components/AdminReservationEditor";
import AdminReservationTable from "../components/AdminReservationTable";
import AdminRoomGrid from "../components/AdminRoomGrid";
import AdminStatCard from "../components/AdminStatCard";
import ManualBookingForm from "../components/ManualBookingForm";
import {
  cancelReservation,
  checkInBooking,
  checkOutBooking,
  clearAdminSession,
  createManualReservation,
  getAdminDashboard,
  getAdminReservations,
  getAdminRooms,
  getAdminSession,
  updateReservation,
  updateRoomStatus,
} from "../services/api";

function DashboardPage() {
  const navigate = useNavigate();
  const [session] = useState(() => getAdminSession());
  const [dashboard, setDashboard] = useState(null);
  const [bookings, setBookings] = useState([]);
  const [rooms, setRooms] = useState([]);
  const [selectedBooking, setSelectedBooking] = useState(null);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  const loadAdminData = async () => {
    const [dashboardResponse, bookingsResponse, roomsResponse] = await Promise.all([
      getAdminDashboard(),
      getAdminReservations({ status: statusFilter, search: search || undefined }),
      getAdminRooms(),
    ]);

    setDashboard(dashboardResponse.data);
    setBookings(bookingsResponse.data.bookings);
    setRooms(roomsResponse.data.rooms);
    setSelectedBooking((current) =>
      current
        ? bookingsResponse.data.bookings.find((entry) => entry.id === current.id) || null
        : null
    );
  };

  useEffect(() => {
    if (!session?.token) {
      navigate("/admin/login", { replace: true, state: { from: "/admin" } });
      return;
    }

    loadAdminData().catch((requestError) => {
      if (requestError.response?.status === 401) {
        clearAdminSession();
        navigate("/admin/login", { replace: true, state: { from: "/admin" } });
      } else {
        setError(requestError.response?.data?.message || "Unable to load admin data.");
      }
    });
  }, [navigate, session?.token, search, statusFilter]);

  const runMutation = async (action) => {
    try {
      setSaving(true);
      setError("");
      await action();
      await loadAdminData();
    } catch (requestError) {
      setError(requestError.response?.data?.message || "Action failed.");
    } finally {
      setSaving(false);
    }
  };

  if (!session?.token) {
    return null;
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
      <section className="rounded-[2rem] border border-pine/10 bg-white p-8 shadow-soft">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-pine/50">Admin portal</p>
            <h1 className="mt-3 font-display text-5xl text-pine">Reservations and front office</h1>
            <p className="mt-4 max-w-3xl text-sm leading-7 text-pine/70">
              Signed in as {session.admin.name}. Seeded login: admin@lakenaivasharesort.com / Admin@123
            </p>
          </div>
          <button
            type="button"
            className="rounded-full border border-pine/15 px-5 py-3 text-sm text-pine"
            onClick={() => {
              clearAdminSession();
              navigate("/admin/login", { replace: true });
            }}
          >
            Sign out
          </button>
        </div>
      </section>

      {dashboard ? (
        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
          <AdminStatCard label="Bookings" value={dashboard.totalBookings} />
          <AdminStatCard label="Occupancy" value={`${dashboard.occupancyRate}%`} accent="text-lake" />
          <AdminStatCard label="Revenue" value={`KES ${dashboard.revenue}`} accent="text-ember" />
          <AdminStatCard label="Today's check-ins" value={dashboard.todayCheckIns} />
          <AdminStatCard label="Today's check-outs" value={dashboard.todayCheckOuts} />
        </section>
      ) : null}

      {error ? <p className="rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-700">{error}</p> : null}

      <section className="grid gap-4 lg:grid-cols-[1.1fr,0.9fr]">
        <div className="rounded-[2rem] border border-pine/10 bg-white p-6 shadow-soft">
          <div className="mb-4 flex flex-wrap gap-3">
            <input
              className="flex-1 rounded-2xl border border-pine/10 bg-mist px-4 py-3"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search by guest, email, booking ID, room"
            />
            <select
              className="rounded-2xl border border-pine/10 bg-mist px-4 py-3"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value)}
            >
              {["all", "upcoming", "current", "past", "Confirmed", "Checked In", "Checked Out", "Cancelled"].map((status) => (
                <option key={status} value={status}>
                  {status}
                </option>
              ))}
            </select>
          </div>
          <AdminReservationTable
            bookings={bookings}
            selectedBookingId={selectedBooking?.id}
            onSelect={setSelectedBooking}
            onCancel={(bookingId) => runMutation(() => cancelReservation(bookingId))}
            onStatusAction={(action, booking) =>
              runMutation(() =>
                action === "checkin" ? checkInBooking(booking.id) : checkOutBooking(booking.id)
              )
            }
          />
        </div>
        <AdminReservationEditor
          booking={selectedBooking}
          saving={saving}
          onSave={(bookingId, payload) => runMutation(() => updateReservation(bookingId, payload))}
        />
      </section>

      <section className="grid gap-8 xl:grid-cols-[0.9fr,1.1fr]">
        <ManualBookingForm
          rooms={rooms.filter((room) => room.status !== "Occupied")}
          saving={saving}
          onCreate={(payload) => runMutation(() => createManualReservation(payload))}
        />
        <div>
          <div className="mb-4">
            <p className="text-sm uppercase tracking-[0.2em] text-pine/50">Room management</p>
            <h2 className="mt-2 font-display text-4xl text-pine">Housekeeping and occupancy</h2>
          </div>
          <AdminRoomGrid
            rooms={rooms}
            onStatusChange={(roomId, status) => runMutation(() => updateRoomStatus(roomId, status))}
          />
        </div>
      </section>
    </div>
  );
}

export default DashboardPage;
