import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import AvailabilityCalendar from "../components/AvailabilityCalendar";
import BookingFlow from "../components/BookingFlow";
import FilterBar from "../components/FilterBar";
import HeroBanner from "../components/HeroBanner";
import RoomCard from "../components/RoomCard";
import { createBooking, getAvailability, getRooms, getServices } from "../services/api";

const today = new Date();
const tomorrow = new Date(today);
tomorrow.setDate(today.getDate() + 1);

const formatDate = (value) => value.toISOString().split("T")[0];

function BookingPage() {
  const navigate = useNavigate();
  const [rooms, setRooms] = useState([]);
  const [availability, setAvailability] = useState([]);
  const [conferenceHalls, setConferenceHalls] = useState([]);
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [selectedConferenceHalls, setSelectedConferenceHalls] = useState([]);
  const [bookingType, setBookingType] = useState("stay");
  const [roomsError, setRoomsError] = useState("");
  const [availabilityError, setAvailabilityError] = useState("");
  const [servicesError, setServicesError] = useState("");
  const [bookingError, setBookingError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [filters, setFilters] = useState({
    startDate: formatDate(today),
    endDate: formatDate(tomorrow),
    type: "All",
    maxPrice: "",
  });

  const handleFilterChange = (field, value) => {
    setFilters((current) => {
      const next = { ...current, [field]: value };

      if (field === "startDate" && next.endDate && value && next.endDate <= value) {
        const nextDay = new Date(`${value}T00:00:00`);
        nextDay.setDate(nextDay.getDate() + 1);
        next.endDate = formatDate(nextDay);
      }

      if (field === "endDate" && next.startDate && value && value <= next.startDate) {
        return current;
      }

      return next;
    });
  };

  useEffect(() => {
    let active = true;

    const loadRooms = async () => {
      try {
        setRoomsError("");
        const { data } = await getRooms({
          startDate: filters.startDate,
          endDate: filters.endDate,
          type: filters.type !== "All" ? filters.type : undefined,
          maxPrice: filters.maxPrice || undefined,
        });

        if (!active) {
          return;
        }

        setRooms(data.rooms);
        setSelectedRoom((current) =>
          current ? data.rooms.find((room) => room.id === current.id) || null : null
        );
      } catch (error) {
        if (!active) {
          return;
        }

        setRooms([]);
        setSelectedRoom(null);
        setRoomsError(
          error.response?.data?.message ||
            "Unable to load rooms right now. Check that the backend is running."
        );
      }
    };

    loadRooms();

    return () => {
      active = false;
    };
  }, [filters.endDate, filters.maxPrice, filters.startDate, filters.type]);

  useEffect(() => {
    let active = true;

    const loadAvailability = async () => {
      try {
        setAvailabilityError("");
        const { data } = await getAvailability({
          startDate: filters.startDate,
          endDate: filters.endDate,
          type: filters.type !== "All" ? filters.type : undefined,
        });

        if (!active) {
          return;
        }

        setAvailability(data.days);
      } catch (error) {
        if (!active) {
          return;
        }

        setAvailability([]);
        setAvailabilityError(
          error.response?.data?.message ||
            "Unable to load availability right now. Check that the backend is running."
        );
      }
    };

    loadAvailability();

    return () => {
      active = false;
    };
  }, [filters.endDate, filters.startDate, filters.type]);

  useEffect(() => {
    let active = true;

    const loadServices = async () => {
      try {
        setServicesError("");
        const { data } = await getServices();

        if (!active) {
          return;
        }

        const halls = data.services.filter((item) => item.category === "Meetings");
        setConferenceHalls(halls);
        setSelectedConferenceHalls((current) =>
          current.filter((selected) => halls.some((hall) => hall.id === selected.id))
        );
      } catch (error) {
        if (!active) {
          return;
        }

        setConferenceHalls([]);
        setSelectedConferenceHalls([]);
        setServicesError(
          error.response?.data?.message ||
            "Unable to load conference halls right now. Check that the backend is running."
        );
      }
    };

    loadServices();

    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (bookingType === "conference") {
      setSelectedRoom(null);
    }
  }, [bookingType]);

  const toggleConferenceHall = (hall) => {
    setSelectedConferenceHalls((current) =>
      current.some((item) => item.id === hall.id)
        ? current.filter((item) => item.id !== hall.id)
        : [...current, hall]
    );
  };

  const handleCreateBooking = async (payload) => {
    try {
      setBookingError("");
      setIsSubmitting(true);
      const { data } = await createBooking(payload);
      navigate(`/payment/${data.booking.id}`, {
        state: {
          booking: data.booking,
          invoiceUrl: data.invoiceUrl,
          paymentUrl: data.paymentUrl,
        },
      });
    } catch (error) {
      setBookingError(
        error.response?.data?.message || "Unable to complete booking right now."
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="pb-20">
      <HeroBanner />
      <div className="mx-auto max-w-7xl space-y-8 px-4 sm:px-6 lg:px-8">
        <FilterBar filters={filters} onChange={handleFilterChange} />
        <section className="luxury-card animate-fade-up p-6">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.26em] text-gold">Booking Mode</p>
              <h2 className="font-display text-3xl text-pine sm:text-4xl">
                Choose your event and stay format
              </h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {[
                { id: "stay", label: "Stay only" },
                { id: "stay+conference", label: "Conference + stay" },
                { id: "conference", label: "Conference only" },
              ].map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setBookingType(option.id)}
                  className={`rounded-full px-5 py-3 text-sm font-medium transition ${
                    bookingType === option.id
                      ? "bg-pine text-white shadow-soft"
                      : "border border-pine/10 bg-white text-pine hover:-translate-y-0.5 hover:border-gold/40"
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </section>
        <AvailabilityCalendar availability={availability} />
        {availabilityError ? (
          <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {availabilityError}
          </p>
        ) : null}
        <div className="grid gap-8 xl:grid-cols-[1.2fr,0.8fr]">
          <section className="space-y-6">
            <div id="rooms" />
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.26em] text-gold">Rooms</p>
                <h2 className="font-display text-3xl text-pine sm:text-4xl">Available stays</h2>
              </div>
              <p className="text-sm text-pine/75">{rooms.length} rooms match your search</p>
            </div>
            {roomsError ? (
              <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                {roomsError}
              </p>
            ) : null}
            {bookingType !== "conference" ? (
              <div className="grid gap-6 lg:grid-cols-2">
                {rooms.map((room) => (
                  <RoomCard
                    key={room.id}
                    room={room}
                    selected={selectedRoom?.id === room.id}
                    onSelect={setSelectedRoom}
                  />
                ))}
              </div>
            ) : (
              <p className="rounded-2xl border border-pine/10 bg-white px-4 py-5 text-sm text-pine/70 shadow-soft">
                Conference-only bookings do not require a room. Select one or more halls below.
              </p>
            )}
            {!roomsError && rooms.length === 0 && bookingType !== "conference" ? (
              <p className="rounded-2xl border border-pine/10 bg-white px-4 py-5 text-sm text-pine/70 shadow-soft">
                No rooms match the current dates and filters. Try a different date range or
                remove the price cap.
              </p>
            ) : null}
            <div className="space-y-6">
              <div>
                <p className="text-sm uppercase tracking-[0.26em] text-gold">Conference Halls</p>
                <h3 className="font-display text-3xl text-pine">Meeting spaces with images</h3>
              </div>
              {servicesError ? (
                <p className="rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {servicesError}
                </p>
              ) : null}
              <div className="grid gap-6 lg:grid-cols-2">
                {conferenceHalls.map((hall) => {
                  const selected = selectedConferenceHalls.some((item) => item.id === hall.id);

                  return (
                    <article
                      key={hall.id}
                      className="group luxury-card transition duration-300 hover:-translate-y-2 hover:shadow-float"
                    >
                      <div className="relative overflow-hidden">
                        <img
                          src={hall.image}
                          alt={hall.name}
                          className="h-64 w-full object-cover transition duration-700 group-hover:scale-110"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-forest/80 via-forest/15 to-transparent" />
                        <div className="absolute inset-x-0 bottom-0 p-6 text-white">
                          <p className="text-xs uppercase tracking-[0.24em] text-sand">Meetings</p>
                          <h4 className="font-display text-4xl leading-none">{hall.name}</h4>
                        </div>
                      </div>
                      <div className="space-y-4 p-6">
                        <p className="text-sm leading-7 text-pine/80">{hall.description}</p>
                        <div className="flex flex-wrap gap-3 text-sm text-pine/75">
                          <span className="rounded-full border border-pine/10 bg-sand/40 px-3 py-2">
                            Capacity: {hall.capacity} guests
                          </span>
                          <span className="rounded-full border border-pine/10 bg-sand/40 px-3 py-2">
                            {hall.setup}
                          </span>
                        </div>
                        <div className="flex items-center justify-between gap-4">
                          <p className="font-semibold text-pine">KES {hall.price}</p>
                          <button
                            type="button"
                            onClick={() => toggleConferenceHall(hall)}
                            className={`rounded-full px-5 py-3 text-sm font-medium transition ${
                              selected
                                ? "bg-ember text-white shadow-soft"
                                : "bg-pine text-white hover:-translate-y-0.5 hover:bg-forest"
                            }`}
                          >
                            {selected ? "Hall selected" : "Add hall"}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
          <BookingFlow
            filters={filters}
            bookingType={bookingType}
            selectedRoom={selectedRoom}
            selectedConferenceHalls={selectedConferenceHalls}
            onCreateBooking={handleCreateBooking}
            isSubmitting={isSubmitting}
            bookingError={bookingError}
          />
        </div>
      </div>
    </div>
  );
}

export default BookingPage;
