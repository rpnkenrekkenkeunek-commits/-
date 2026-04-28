"use client";

import { useState } from "react";
import { ChevronDown, Globe, Server, Shield, Plus } from "lucide-react";
import { bans } from "@/lib/data";

export default function BansPage() {
  const [typeFilter, setTypeFilter] = useState("all");

  const filtered = bans.filter((b) =>
    typeFilter === "all" || b.type === typeFilter
  );

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Bans</h1>
          <p className="text-sm text-text-secondary mt-1">{bans.length} total bans</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-danger hover:bg-danger/90 text-white rounded-lg text-sm font-medium transition-colors">
          <Plus className="w-4 h-4" />
          Add ban
        </button>
      </div>

      <div className="flex items-center gap-3 mb-4">
        <div className="relative">
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="appearance-none pl-4 pr-10 py-2.5 bg-bg-card rounded-lg border border-border text-sm text-text-secondary focus:outline-none focus:border-accent-blue/50 cursor-pointer"
          >
            <option value="all">All types</option>
            <option value="global">Global</option>
            <option value="server">Server</option>
          </select>
          <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
        </div>
      </div>

      <div className="rounded-xl border border-border overflow-hidden bg-bg-card backdrop-blur-xl">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Player</th>
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Reason</th>
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Type</th>
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Duration</th>
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Banned by</th>
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Date</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((ban) => (
              <tr key={ban.id} className="border-b border-border/50 hover:bg-white/[0.02] transition-colors">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-danger/20 flex items-center justify-center text-xs font-medium text-danger">
                      {ban.player[0]}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-text-primary">{ban.player}</div>
                      <div className="text-xs font-mono text-text-muted">{ban.steamId}</div>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <span className="text-sm text-text-secondary">{ban.reason}</span>
                </td>
                <td className="px-5 py-3.5">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium ${
                    ban.type === "global" ? "bg-danger/15 text-danger" : "bg-warning/15 text-warning"
                  }`}>
                    {ban.type === "global" ? <Globe className="w-3 h-3" /> : <Server className="w-3 h-3" />}
                    {ban.type}
                  </span>
                  {ban.ipBan && (
                    <span className="ml-2 inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-medium bg-danger/10 text-danger">
                      <Shield className="w-3 h-3" /> IP
                    </span>
                  )}
                </td>
                <td className="px-5 py-3.5">
                  <span className={`text-sm ${ban.duration === "Permanent" ? "text-danger font-medium" : "text-text-secondary"}`}>
                    {ban.duration}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <span className="text-sm text-text-secondary">{ban.bannedBy}</span>
                </td>
                <td className="px-5 py-3.5">
                  <span className="text-sm text-text-muted">{ban.time}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
