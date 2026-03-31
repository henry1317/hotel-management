function HeroBanner() {
  return (
    <section className="relative overflow-hidden px-4 pt-6 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl overflow-hidden rounded-[2.5rem] bg-hero-luxury shadow-float">
        <div className="grid gap-10 px-6 py-12 sm:px-8 lg:grid-cols-[1.25fr,0.75fr] lg:px-12 lg:py-20">
          <div className="space-y-7">
            <span className="inline-flex animate-fade-up rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium uppercase tracking-[0.24em] text-sand">
              Escape to the shore of Lake Naivasha
            </span>
            <div className="space-y-5">
              <h1 className="max-w-3xl font-display text-5xl leading-[0.94] text-white sm:text-6xl lg:text-7xl">
                Refined lakeside stays with calm luxury and seamless booking.
              </h1>
              <p className="max-w-2xl text-lg leading-8 text-white/78">
                Discover duplex suites, superior rooms, and penthouses presented with a
                more polished resort experience, complete with real-time availability,
                direct confirmation, and guided payment.
              </p>
            </div>
            <div className="flex flex-wrap gap-4">
              <a href="#rooms" className="luxury-button-accent">
                Explore Rooms
              </a>
              <a
                href="#availability"
                className="luxury-button border border-white/20 bg-white/10 text-white hover:-translate-y-0.5 hover:bg-white/15"
              >
                View Availability
              </a>
            </div>
          </div>
          <div className="luxury-card animate-fade-up p-6 lg:translate-y-10">
            <div className="space-y-4">
              <p className="text-sm uppercase tracking-[0.3em] text-pine/55">Stay Highlights</p>
              <div className="grid gap-4">
                {[
                  { label: "Room Collection", value: "5 refined categories" },
                  { label: "Experiences", value: "Dining, boating, pool, gym" },
                  { label: "Guest Journey", value: "Availability to payment in one flow" },
                ].map((item, index) => (
                  <div
                    key={item.label}
                    className={`rounded-[1.5rem] border border-pine/10 bg-white/70 p-4 transition hover:-translate-y-1 hover:border-gold/40 hover:shadow-soft ${
                      index === 1 ? "animate-floaty" : ""
                    }`}
                  >
                    <p className="text-xs uppercase tracking-[0.2em] text-pine/45">{item.label}</p>
                    <p className="mt-2 font-display text-2xl leading-tight text-pine">{item.value}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HeroBanner;
