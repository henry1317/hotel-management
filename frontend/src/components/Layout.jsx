import { NavLink, Outlet } from "react-router-dom";

const navLinkClass = ({ isActive }) =>
  `flex-1 rounded-full px-4 py-2 text-center text-sm tracking-[0.16em] transition lg:flex-none ${
    isActive
      ? "bg-pine text-white shadow-soft"
      : "text-pine/80 hover:-translate-y-0.5 hover:bg-white hover:text-pine"
  }`;

function Layout() {
  return (
    <div className="min-h-screen bg-resort-glow text-charcoal">
      <header className="sticky top-0 z-20 border-b border-pine/10 bg-mist/80 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4 sm:px-6 lg:flex-row lg:items-center lg:justify-between lg:px-8">
          <div className="animate-fade-up">
            <p className="font-display text-3xl tracking-[0.08em] text-pine">Lake Naivasha Resort</p>
            <p className="text-sm uppercase tracking-[0.24em] text-gold">Lakeside stays, dining, and events</p>
          </div>
          <nav className="luxury-panel flex w-full flex-wrap items-center gap-2 rounded-[1.5rem] p-1.5 lg:w-auto lg:rounded-full">
            <NavLink to="/" end className={navLinkClass}>
              Booking
            </NavLink>
            <NavLink to="/amenities" className={navLinkClass}>
              Amenities
            </NavLink>
            <NavLink to="/admin" className={navLinkClass}>
              Admin
            </NavLink>
          </nav>
        </div>
      </header>
      <main className="animate-fade-up">
        <Outlet />
      </main>
    </div>
  );
}

export default Layout;
