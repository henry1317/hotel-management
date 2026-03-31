function AdminStatCard({ label, value, accent }) {
  return (
    <div className="rounded-[1.75rem] border border-pine/10 bg-white p-5 shadow-soft">
      <p className="text-sm uppercase tracking-[0.2em] text-pine/50">{label}</p>
      <p className={`mt-3 text-4xl font-semibold ${accent || "text-pine"}`}>{value}</p>
    </div>
  );
}

export default AdminStatCard;
