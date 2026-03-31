import { BedDouble, Users } from "lucide-react";

function RoomCard({ room, selected, onSelect }) {
  return (
    <article className="group luxury-card h-full transition duration-300 hover:-translate-y-2 hover:shadow-float">
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 z-10 bg-gradient-to-t from-forest/75 via-forest/15 to-transparent opacity-80 transition duration-300 group-hover:opacity-95" />
        <img
          src={room.images?.[0]}
          alt={room.type}
          className="h-64 w-full object-cover transition duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-x-0 bottom-0 z-20 flex items-end justify-between gap-4 p-6 text-white">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-sand">{room.room_number}</p>
            <h3 className="font-display text-4xl leading-none">{room.type}</h3>
          </div>
          <div className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-right backdrop-blur">
            <p className="text-xs uppercase tracking-[0.2em] text-white/70">Per night</p>
            <p className="text-xl font-semibold text-white">KES {room.price_per_night}</p>
          </div>
        </div>
      </div>
      <div className="space-y-4 p-6">
        <p className="text-sm leading-7 text-pine/80">{room.description}</p>

        <div className="flex flex-wrap gap-3 text-sm text-pine/75">
          <span className="inline-flex items-center gap-2 rounded-full border border-pine/10 bg-sand/40 px-3 py-2 transition group-hover:border-gold/40">
            <BedDouble size={16} />
            {room.status}
          </span>
          <span className="inline-flex items-center gap-2 rounded-full border border-pine/10 bg-sand/40 px-3 py-2 transition group-hover:border-gold/40">
            <Users size={16} />
            {room.capacity} guests
          </span>
        </div>

        <button
          type="button"
          onClick={() => onSelect(room)}
          className={`w-full rounded-full px-5 py-3 text-sm font-medium transition duration-300 ${
            selected
              ? "bg-ember text-white shadow-soft"
              : "bg-pine text-white hover:-translate-y-0.5 hover:bg-forest hover:shadow-soft"
          }`}
        >
          {selected ? "Selected for booking" : "Choose this room"}
        </button>
      </div>
    </article>
  );
}

export default RoomCard;
