import Link from "next/link";

export function Hero() {
  return (
    <section className="pt-32 pb-16 px-6">
      <div className="max-w-4xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-bg-card border border-border mb-8 text-sm text-text-secondary">
          <span className="w-2 h-2 rounded-full bg-accent-blue animate-pulse" />
          Now with RCC integration
        </div>
        <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight mb-6 tracking-tight">
          Start being more{" "}
          <span className="text-accent-blue">attentive</span>
          <br />
          to your RUST projects
        </h1>
        <p className="text-lg md:text-xl text-text-secondary max-w-2xl mx-auto mb-10 leading-relaxed">
          Simple and honest tool for serious projects. No bloat, lightweight, secure.
          One panel to manage all your Rust servers.
        </p>
        <div className="flex items-center justify-center gap-4">
          <Link
            href="/dashboard"
            className="px-8 py-3.5 bg-accent-blue hover:bg-accent-blue-hover text-white font-semibold rounded-xl transition-all hover:shadow-[0_0_30px_rgba(75,139,245,0.3)] text-base"
          >
            Start for free
          </Link>
          <Link
            href="/pricing"
            className="px-8 py-3.5 border border-border hover:border-border-hover text-text-secondary hover:text-text-primary font-semibold rounded-xl transition-all text-base"
          >
            Pricing
          </Link>
        </div>
      </div>
    </section>
  );
}
