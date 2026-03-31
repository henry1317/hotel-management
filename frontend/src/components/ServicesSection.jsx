function ServicesSection({ services }) {
  return (
    <section className="rounded-[2rem] border border-pine/10 bg-pine p-6 text-white shadow-soft">
      <div className="mb-6">
        <p className="text-sm uppercase tracking-[0.2em] text-white/60">Experiences</p>
        <h2 className="font-display text-3xl">Amenities and services</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {services
          .filter((item) => item.category !== "Dining")
          .map((item) => (
            <div key={item.id} className="overflow-hidden rounded-3xl bg-white/10 p-0">
              {item.image ? (
                <img src={item.image} alt={item.name} className="h-52 w-full object-cover" />
              ) : null}
              <div className="p-5">
                <div className="flex items-center justify-between gap-4">
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <span className="text-sm text-sand">
                    {item.price ? `KES ${item.price}` : "Included"}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-6 text-white/75">{item.description}</p>
                {item.capacity ? (
                  <p className="mt-3 text-sm text-sand">
                    Capacity: {item.capacity} guests
                    {item.setup ? ` | ${item.setup}` : ""}
                  </p>
                ) : null}
              </div>
            </div>
          ))}
      </div>
    </section>
  );
}

export default ServicesSection;
