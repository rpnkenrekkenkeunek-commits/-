import { trustLogos } from "@/lib/data";

export function SocialProof() {
  const doubled = [...trustLogos, ...trustLogos];

  return (
    <section className="py-16 border-y border-border overflow-hidden">
      <div className="text-center mb-8">
        <p className="text-xs uppercase tracking-[0.2em] text-text-muted font-semibold">
          Trusted by over 150 projects, including
        </p>
      </div>
      <div className="relative">
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-bg-primary to-transparent z-10" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-bg-primary to-transparent z-10" />
        <div className="flex gap-12 animate-[marquee_30s_linear_infinite]" style={{ width: "max-content" }}>
          {doubled.map((logo, idx) => (
            <div
              key={idx}
              className="flex items-center gap-3 px-6 py-3 rounded-xl bg-bg-card border border-border whitespace-nowrap"
            >
              <div className="w-8 h-8 rounded-lg bg-bg-secondary flex items-center justify-center text-xs font-bold text-text-secondary">
                {logo[0]}
              </div>
              <span className="text-sm font-medium text-text-secondary">{logo}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
