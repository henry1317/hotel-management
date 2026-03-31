function MenuSection({ services }) {
  return (
    <section className="rounded-[2rem] border border-pine/10 bg-white p-6 shadow-soft">
      <div className="mb-6">
        <p className="text-sm uppercase tracking-[0.2em] text-pine/60">Dining</p>
        <h2 className="font-display text-3xl text-pine">Restaurant menu highlights</h2>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {services
          .filter((item) => item.category === "Dining")
          .map((item) => (
            <div key={item.id} className="rounded-3xl bg-mist p-5">
              <div className="flex items-center justify-between gap-4">
                <h3 className="text-lg font-semibold text-pine">{item.name}</h3>
                <span className="text-sm font-medium text-ember">KES {item.price}</span>
              </div>
              <p className="mt-2 text-sm leading-6 text-pine/75">{item.description}</p>
            </div>
          ))}
      </div>
    </section>
  );
}

export default MenuSection;
