"use client";

import { useState } from "react";
import { Users, MessageSquare, AlertTriangle, Search, Eye, Image, Ban, BedDouble, BarChart3 } from "lucide-react";

const tabs = [
  { id: "players", label: "Players", icon: Users },
  { id: "chat", label: "Chat", icon: MessageSquare },
  { id: "reports", label: "Reports", icon: AlertTriangle },
  { id: "inspections", label: "Inspections", icon: Search },
  { id: "signs", label: "Signs", icon: Image },
  { id: "bans", label: "Bans", icon: Ban },
  { id: "sleeping-bags", label: "Sleeping bags", icon: BedDouble },
  { id: "statistics", label: "Statistics", icon: BarChart3 },
];

const sidebarItems = {
  moderation: [
    { icon: Users, label: "Players", active: true },
    { icon: MessageSquare, label: "Chat" },
    { icon: AlertTriangle, label: "Reports" },
    { icon: Eye, label: "Checks" },
    { icon: Image, label: "Drawings" },
    { icon: Ban, label: "Alerts" },
    { icon: BedDouble, label: "Sleeping bags" },
  ],
  control: [
    { icon: BarChart3, label: "Statistics" },
    { icon: Search, label: "Servers" },
  ],
};

const demoPlayers = [
  { name: "ShadowHunter", status: "online", ip: "185.12.**.67", country: "🇷🇺", city: "Moscow", provider: "Rostelecom", server: "Main", serverColor: "#8B5CF6" },
  { name: "RustLord2026", status: "online", ip: "92.38.**.55", country: "🇺🇦", city: "Kyiv", provider: "Kyivstar", server: "Main", serverColor: "#8B5CF6" },
  { name: "NightWolf_RU", status: "online", ip: "178.34.**.12", country: "🇷🇺", city: "St. Petersburg", provider: "MTS", server: "Modded 2x", serverColor: "#EC4899" },
  { name: "xXDestroyerXx", status: "online", ip: "45.89.**.45", country: "🇩🇪", city: "Berlin", provider: "Deutsche Telekom", server: "Vanilla", serverColor: "#22C55E" },
  { name: "peaceful_farmer", status: "online", ip: "91.215.**.89", country: "🇵🇱", city: "Warsaw", provider: "Orange Polska", server: "Main", serverColor: "#8B5CF6" },
  { name: "AK47_Master", status: "offline", ip: "176.59.**.12", country: "🇷🇺", city: "Novosibirsk", provider: "Beeline", server: "Modded 2x", serverColor: "#EC4899" },
  { name: "BaseBuilder_Pro", status: "online", ip: "82.147.**.23", country: "🇹🇷", city: "Istanbul", provider: "Turk Telekom", server: "Vanilla", serverColor: "#22C55E" },
];

export function DemoBlock() {
  const [activeTab, setActiveTab] = useState("players");

  return (
    <section className="pb-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-wrap gap-2 justify-center mb-6">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                  activeTab === tab.id
                    ? "bg-accent-blue text-white"
                    : "bg-bg-card border border-border text-text-secondary hover:text-text-primary hover:border-border-hover"
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="rounded-2xl border border-border overflow-hidden bg-bg-card backdrop-blur-xl shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
          <div className="flex">
            {/* Sidebar Preview */}
            <div className="w-56 border-r border-border bg-bg-sidebar hidden lg:block">
              <div className="p-4 border-b border-border">
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-accent-blue flex items-center justify-center">
                    <span className="text-white text-xs font-bold">RP</span>
                  </div>
                  <span className="text-sm font-semibold text-text-primary">My Project</span>
                </div>
              </div>

              <div className="p-3">
                <div className="relative mb-3">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
                  <div className="w-full pl-9 pr-3 py-2 bg-bg-primary/50 rounded-lg border border-border text-xs text-text-muted">
                    Search...
                  </div>
                </div>

                <div className="text-[10px] uppercase tracking-wider text-text-muted font-semibold mb-2 px-2">Moderation</div>
                {sidebarItems.moderation.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className={`flex items-center gap-2.5 px-2.5 py-2 rounded-md text-xs mb-0.5 ${
                        item.active
                          ? "bg-accent-blue/15 text-accent-blue font-medium"
                          : "text-text-secondary hover:text-text-primary"
                      }`}
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {item.label}
                    </div>
                  );
                })}

                <div className="text-[10px] uppercase tracking-wider text-text-muted font-semibold mb-2 mt-4 px-2">Control</div>
                {sidebarItems.control.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.label}
                      className="flex items-center gap-2.5 px-2.5 py-2 rounded-md text-xs text-text-secondary mb-0.5"
                    >
                      <Icon className="w-3.5 h-3.5" />
                      {item.label}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Main Content Preview */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center justify-between px-5 py-3 border-b border-border">
                <div className="flex items-center gap-3">
                  <Search className="w-4 h-4 text-text-muted" />
                  <span className="text-sm text-text-muted">Search players by name, Steam ID, IP...</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-text-secondary">
                  <span className="w-2 h-2 rounded-full bg-success" />
                  3 servers connected
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border text-left">
                      <th className="px-5 py-3 text-xs font-medium text-text-muted uppercase tracking-wider">Player</th>
                      <th className="px-5 py-3 text-xs font-medium text-text-muted uppercase tracking-wider hidden sm:table-cell">IP Address</th>
                      <th className="px-5 py-3 text-xs font-medium text-text-muted uppercase tracking-wider hidden md:table-cell">Country</th>
                      <th className="px-5 py-3 text-xs font-medium text-text-muted uppercase tracking-wider hidden lg:table-cell">City</th>
                      <th className="px-5 py-3 text-xs font-medium text-text-muted uppercase tracking-wider hidden xl:table-cell">Provider</th>
                      <th className="px-5 py-3 text-xs font-medium text-text-muted uppercase tracking-wider">Server</th>
                    </tr>
                  </thead>
                  <tbody>
                    {demoPlayers.map((player, idx) => (
                      <tr key={idx} className="border-b border-border/50 hover:bg-white/[0.02] transition-colors">
                        <td className="px-5 py-3">
                          <div className="flex items-center gap-3">
                            <div className="relative">
                              <div className="w-8 h-8 rounded-lg bg-bg-secondary flex items-center justify-center text-xs font-medium text-text-secondary">
                                {player.name[0]}
                              </div>
                              <span className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-bg-card ${player.status === "online" ? "bg-success" : "bg-text-muted"}`} />
                            </div>
                            <div>
                              <div className="text-sm font-medium text-text-primary">{player.name}</div>
                            </div>
                          </div>
                        </td>
                        <td className="px-5 py-3 hidden sm:table-cell">
                          <span className="text-xs font-mono text-text-secondary">{player.ip}</span>
                        </td>
                        <td className="px-5 py-3 hidden md:table-cell">
                          <span className="text-sm">{player.country}</span>
                        </td>
                        <td className="px-5 py-3 hidden lg:table-cell">
                          <span className="text-sm text-text-secondary">{player.city}</span>
                        </td>
                        <td className="px-5 py-3 hidden xl:table-cell">
                          <span className="text-sm text-text-secondary">{player.provider}</span>
                        </td>
                        <td className="px-5 py-3">
                          <span
                            className="inline-flex px-2.5 py-1 rounded-md text-xs font-medium text-white"
                            style={{ backgroundColor: player.serverColor }}
                          >
                            {player.server}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
