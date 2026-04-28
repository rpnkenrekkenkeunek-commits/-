"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, Filter, ChevronDown } from "lucide-react";
import { players } from "@/lib/data";

export default function PlayersPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [serverFilter, setServerFilter] = useState("all");

  const filtered = players.filter((p) => {
    const matchesSearch =
      p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      p.id.includes(searchQuery) ||
      p.ip.includes(searchQuery);
    const matchesServer = serverFilter === "all" || p.server === serverFilter;
    return matchesSearch && matchesServer;
  });

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Players</h1>
          <p className="text-sm text-text-secondary mt-1">{players.filter(p => p.status === "online").length} online · {players.length} total</p>
        </div>
      </div>

      <div className="flex items-center gap-3 mb-4">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-text-muted" />
          <input
            type="text"
            placeholder="Search by name, Steam ID, IP..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 bg-bg-card rounded-lg border border-border text-sm placeholder:text-text-muted focus:outline-none focus:border-accent-blue/50"
          />
        </div>
        <div className="relative">
          <select
            value={serverFilter}
            onChange={(e) => setServerFilter(e.target.value)}
            className="appearance-none pl-4 pr-10 py-2.5 bg-bg-card rounded-lg border border-border text-sm text-text-secondary focus:outline-none focus:border-accent-blue/50 cursor-pointer"
          >
            <option value="all">All servers</option>
            <option value="Main">Main</option>
            <option value="Modded 2x">Modded 2x</option>
            <option value="Vanilla">Vanilla</option>
          </select>
          <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-text-muted pointer-events-none" />
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-bg-card rounded-lg border border-border text-sm text-text-secondary hover:border-border-hover transition-colors">
          <Filter className="w-4 h-4" />
          Filters
        </button>
      </div>

      <div className="rounded-xl border border-border overflow-hidden bg-bg-card backdrop-blur-xl">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Player</th>
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">IP Address</th>
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Country</th>
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">City</th>
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Provider</th>
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Server</th>
            </tr>
          </thead>
          <tbody>
            {filtered.map((player) => (
              <tr key={player.id} className="border-b border-border/50 hover:bg-white/[0.02] transition-colors">
                <td className="px-5 py-3.5">
                  <Link href={`/dashboard/players/${player.id}`} className="flex items-center gap-3 group">
                    <div className="relative">
                      <div className="w-9 h-9 rounded-lg bg-bg-secondary flex items-center justify-center text-sm font-medium text-text-secondary">
                        {player.name[0]}
                      </div>
                      <span className={`absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full border-2 border-bg-card ${player.status === "online" ? "bg-success" : "bg-text-muted"}`} />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-text-primary group-hover:text-accent-blue transition-colors">{player.name}</div>
                      <div className="text-xs text-text-muted font-mono">{player.id}</div>
                    </div>
                  </Link>
                </td>
                <td className="px-5 py-3.5">
                  <span className="text-sm font-mono text-text-secondary">{player.ip}</span>
                </td>
                <td className="px-5 py-3.5">
                  <span className="text-sm">{player.countryFlag} {player.country}</span>
                </td>
                <td className="px-5 py-3.5">
                  <span className="text-sm text-text-secondary">{player.city}</span>
                </td>
                <td className="px-5 py-3.5">
                  <span className="text-sm text-text-secondary">{player.provider}</span>
                </td>
                <td className="px-5 py-3.5">
                  <span className="inline-flex px-2.5 py-1 rounded-md text-xs font-medium text-white" style={{ backgroundColor: player.serverColor }}>
                    {player.server}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
