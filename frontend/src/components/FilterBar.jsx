const roomTypes = [
  "All",
  "Duplex Single",
  "Duplex Double",
  "Superior",
  "Penthouse (3-bedroom)",
  "Penthouse (4-bedroom)",
];

function FilterBar({ filters, onChange }) {
  return (
    <section className="luxury-card animate-fade-up p-6">
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-5">
        <label className="space-y-2">
          <span className="text-sm font-medium uppercase tracking-[0.16em] text-pine/70">Check-in</span>
          <input
            className="luxury-input"
            type="date"
            value={filters.startDate}
            onChange={(event) => onChange("startDate", event.target.value)}
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-medium uppercase tracking-[0.16em] text-pine/70">Check-out</span>
          <input
            className="luxury-input"
            type="date"
            value={filters.endDate}
            onChange={(event) => onChange("endDate", event.target.value)}
          />
        </label>
        <label className="space-y-2">
          <span className="text-sm font-medium uppercase tracking-[0.16em] text-pine/70">Room Type</span>
          <select
            className="luxury-input"
            value={filters.type}
            onChange={(event) => onChange("type", event.target.value)}
          >
            {roomTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </label>
        <label className="space-y-2">
          <span className="text-sm font-medium uppercase tracking-[0.16em] text-pine/70">Max Nightly Rate</span>
          <input
            className="luxury-input"
            type="number"
            min="0"
            value={filters.maxPrice}
            onChange={(event) => onChange("maxPrice", event.target.value)}
            placeholder="No cap"
          />
        </label>
        <div className="rounded-[1.6rem] bg-pine p-5 text-white shadow-soft transition hover:-translate-y-1 hover:shadow-float">
          <p className="text-sm uppercase tracking-[0.26em] text-gold">Search note</p>
          <p className="mt-2 text-sm leading-6">
            Availability refreshes using your selected dates, then limits room options to
            unbooked inventory.
          </p>
        </div>
      </div>
    </section>
  );
}

export default FilterBar;
