const stats = [
  { value: "16.8mil", label: "players" },
  { value: "504k", label: "inspections" },
  { value: "1.2mil", label: "bans" },
  { value: "6.6mil", label: "reports" },
  { value: "569.4mil", label: "messages" },
];

export function Stats() {
  return (
    <section className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="rounded-2xl bg-bg-card border border-border p-12 backdrop-blur-xl">
          <div className="grid grid-cols-2 md:grid-cols-5 gap-8">
            {stats.map((stat, idx) => (
              <div key={idx} className="text-center">
                <div className="text-3xl md:text-4xl font-bold text-text-primary mb-1">{stat.value}</div>
                <div className="text-sm text-text-muted">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
