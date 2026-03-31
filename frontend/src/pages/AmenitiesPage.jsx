import { useEffect, useState } from "react";
import MenuSection from "../components/MenuSection";
import ServicesSection from "../components/ServicesSection";
import { getServices } from "../services/api";

const gallery = [
  "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=1200&q=80",
  "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80",
];

function AmenitiesPage() {
  const [services, setServices] = useState([]);

  useEffect(() => {
    const loadServices = async () => {
      const { data } = await getServices();
      setServices(data.services);
    };

    loadServices();
  }, []);

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
      <section className="space-y-4">
        <p className="text-sm uppercase tracking-[0.2em] text-pine/60">Gallery</p>
        <h1 className="font-display text-5xl text-pine">
          Resort spaces, conference halls, and lakefront views
        </h1>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {gallery.map((image) => (
            <img
              key={image}
              src={image}
              alt="Lake Naivasha Resort"
              className="h-72 w-full rounded-[2rem] object-cover shadow-soft"
            />
          ))}
        </div>
      </section>
      <MenuSection services={services} />
      <ServicesSection services={services} />
    </div>
  );
}

export default AmenitiesPage;
