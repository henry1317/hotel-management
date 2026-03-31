function AdminRoomGrid({ rooms, onStatusChange }) {
  const statuses = ["Vacant", "Occupied", "Cleaning"];

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {rooms.map((room) => (
        <div key={room.id} className="rounded-[2rem] border border-pine/10 bg-white p-5 shadow-soft">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-ember">{room.room_number}</p>
              <h3 className="mt-2 font-display text-3xl text-pine">{room.type}</h3>
            </div>
            <span className="rounded-full bg-sand/50 px-4 py-2 text-sm text-pine">{room.status}</span>
          </div>
          <p className="mt-3 text-sm leading-6 text-pine/70">{room.description}</p>
          <div className="mt-4 flex flex-wrap gap-2">
            {statuses.map((status) => (
              <button
                key={status}
                type="button"
                className={`rounded-full px-4 py-2 text-xs font-medium ${
                  room.status === status
                    ? "bg-pine text-white"
                    : "border border-pine/15 bg-mist text-pine"
                }`}
                onClick={() => onStatusChange(room.id, status)}
              >
                {status}
              </button>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default AdminRoomGrid;
