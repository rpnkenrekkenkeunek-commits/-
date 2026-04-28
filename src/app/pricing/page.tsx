import { Header } from "@/components/landing/Header";
import { Footer } from "@/components/landing/Footer";
import { Check } from "lucide-react";
import Link from "next/link";

const plans = [
  {
    name: "Base",
    price: "$20",
    period: "/mo",
    trial: "7 days free trial",
    highlight: false,
    cta: "Start free trial",
    limits: "100k players in DB · 2 servers",
    features: [
      "Player state & information",
      "Player steam info",
      "Player nickname history",
      "Player IP/session history",
      "Chat system",
      "Report system",
      "Inspection system",
      "Ban system",
      "Access projects ban lists",
      "Alert system",
      "Staff system",
      "Custom actions",
      "Sleeping bag transfer log",
      "Mute system",
      "Player statistics",
      "Signs manage system",
    ],
  },
  {
    name: "Plus",
    price: "$40",
    period: "/mo",
    trial: null,
    highlight: true,
    cta: "Get started",
    limits: "500k players in DB · 5 servers",
    features: [
      "All Base features",
      "Combatlog of every kill",
      "Team history",
      "Auto-kick system",
      "Custom alerts",
      "Staff performance statistics",
      "Server statistics",
      "API access",
    ],
  },
  {
    name: "Enterprise",
    price: "Custom",
    period: "",
    trial: null,
    highlight: false,
    cta: "Contact",
    limits: "From 500k players · From 5 servers",
    features: [
      "All Plus features",
      "Priority support",
      "Custom integrations",
      "Dedicated infrastructure",
      "SLA guarantee",
    ],
  },
];

export default function PricingPage() {
  return (
    <div className="min-h-screen bg-bg-primary">
      <Header />

      <section className="pt-32 pb-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Pick your plan</h1>
            <p className="text-lg text-text-secondary">Select a plan that fits your needs.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {plans.map((plan) => (
              <div
                key={plan.name}
                className={`relative rounded-2xl border p-8 flex flex-col ${
                  plan.highlight
                    ? "border-accent-blue bg-accent-blue/5 shadow-[0_0_40px_rgba(75,139,245,0.15)]"
                    : "border-border bg-bg-card"
                } backdrop-blur-xl`}
              >
                {plan.highlight && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-accent-blue text-white text-xs font-semibold rounded-full">
                    Most popular
                  </div>
                )}

                <div className="mb-6">
                  <h3 className="text-xl font-bold mb-2">{plan.name}</h3>
                  <div className="flex items-baseline gap-1">
                    <span className="text-4xl font-bold">{plan.price}</span>
                    <span className="text-text-muted">{plan.period}</span>
                  </div>
                  {plan.trial && (
                    <div className="mt-2 text-sm text-accent-blue font-medium">{plan.trial}</div>
                  )}
                  <div className="mt-3 text-xs text-text-muted">{plan.limits}</div>
                </div>

                <div className="flex-1 mb-8">
                  <ul className="space-y-3">
                    {plan.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-3 text-sm text-text-secondary">
                        <Check className="w-4 h-4 text-success mt-0.5 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <Link
                  href={plan.name === "Enterprise" ? "#" : "/dashboard"}
                  className={`w-full py-3 rounded-xl text-center font-semibold text-sm transition-all ${
                    plan.highlight
                      ? "bg-accent-blue hover:bg-accent-blue-hover text-white"
                      : "border border-border hover:border-border-hover text-text-primary hover:bg-white/5"
                  }`}
                >
                  {plan.cta}
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-20 text-center">
            <div className="inline-block rounded-2xl bg-bg-card border border-border p-8 backdrop-blur-xl">
              <h3 className="text-xl font-bold mb-2">You have questions? We have answers.</h3>
              <p className="text-text-secondary mb-6">Reach out to our support team for any inquiries.</p>
              <a
                href="#"
                className="inline-flex items-center gap-2 px-6 py-3 bg-accent-blue hover:bg-accent-blue-hover text-white font-semibold rounded-xl transition-colors"
              >
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M11.944 0A12 12 0 000 12a12 12 0 0012 12 12 12 0 0012-12A12 12 0 0012 0a12 12 0 00-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 01.171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.479.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/></svg>
                Support chat
              </a>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
