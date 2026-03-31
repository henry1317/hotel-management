function AvailabilityCalendar({ availability }) {
  return (
    <section id="availability" className="luxury-card animate-fade-up p-6">
      <div className="mb-5 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm uppercase tracking-[0.24em] text-gold">Availability</p>
          <h2 className="font-display text-3xl text-pine sm:text-4xl">Live inventory snapshot</h2>
        </div>
        <p className="max-w-md text-sm leading-6 text-pine/70">
          Daily counts reflect unbooked rooms across your search window.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7">
        {availability.map((day) => (
          <div
            key={day.date}
            className="group rounded-[1.75rem] border border-pine/10 bg-white/70 p-4 shadow-inset transition duration-300 hover:-translate-y-1 hover:border-gold/40 hover:bg-white hover:shadow-soft"
          >
            <p className="text-xs uppercase tracking-[0.2em] text-pine/50">{day.weekday}</p>
            <p className="mt-1 text-lg font-semibold text-pine">{day.label}</p>
            <p className="mt-4 font-display text-4xl font-semibold text-lake transition group-hover:text-pine">
              {day.availableRooms}
            </p>
            <p className="text-sm text-pine/65">rooms available</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export default AvailabilityCalendar;
