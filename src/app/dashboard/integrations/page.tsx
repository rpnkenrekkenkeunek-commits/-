"use client";

import { Puzzle, ExternalLink, Check, X } from "lucide-react";

const integrations = [
  {
    name: "RustCheatCheck (RCC)",
    description: "Automated cheat detection and player verification system",
    status: "connected" as const,
    icon: "🛡️",
  },
  {
    name: "Discord",
    description: "Send alerts, reports, and notifications to Discord channels",
    status: "connected" as const,
    icon: "💬",
  },
  {
    name: "API Access",
    description: "REST API for custom integrations and automation",
    status: "available" as const,
    icon: "🔗",
  },
  {
    name: "Telegram",
    description: "Get instant notifications via Telegram bot",
    status: "disconnected" as const,
    icon: "📱",
  },
  {
    name: "Custom Webhooks",
    description: "Send events to custom endpoints",
    status: "available" as const,
    icon: "🪝",
  },
];

export default function IntegrationsPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Integrations</h1>
          <p className="text-sm text-text-secondary mt-1">Connect third-party services to enhance your workflow</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {integrations.map((integration, idx) => (
          <div key={idx} className="rounded-xl border border-border bg-bg-card backdrop-blur-xl p-6 hover:border-border-hover transition-all">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-bg-secondary flex items-center justify-center text-2xl">
                  {integration.icon}
                </div>
                <div>
                  <div className="text-base font-semibold text-text-primary">{integration.name}</div>
                  <div className="text-sm text-text-secondary mt-0.5">{integration.description}</div>
                </div>
              </div>
            </div>
            <div className="flex items-center justify-between pt-4 border-t border-border">
              <span className={`flex items-center gap-1.5 text-xs font-medium ${
                integration.status === "connected" ? "text-success" :
                integration.status === "disconnected" ? "text-danger" :
                "text-text-muted"
              }`}>
                {integration.status === "connected" ? <Check className="w-3.5 h-3.5" /> :
                 integration.status === "disconnected" ? <X className="w-3.5 h-3.5" /> :
                 <Puzzle className="w-3.5 h-3.5" />}
                {integration.status === "connected" ? "Connected" :
                 integration.status === "disconnected" ? "Disconnected" :
                 "Available"}
              </span>
              <button className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                integration.status === "connected"
                  ? "bg-bg-secondary text-text-secondary border border-border hover:bg-bg-secondary/80"
                  : "bg-accent-blue text-white hover:bg-accent-blue-hover"
              }`}>
                {integration.status === "connected" ? "Configure" : "Connect"}
                <ExternalLink className="w-3 h-3" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
