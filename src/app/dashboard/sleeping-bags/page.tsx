"use client";

import { BedDouble, MapPin } from "lucide-react";
import { sleepingBags } from "@/lib/data";

export default function SleepingBagsPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Sleeping Bags</h1>
          <p className="text-sm text-text-secondary mt-1">Track sleeping bag transfers between players</p>
        </div>
      </div>

      <div className="rounded-xl border border-border overflow-hidden bg-bg-card backdrop-blur-xl">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">From</th>
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">To</th>
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Bag Name</th>
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Coordinates</th>
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Server</th>
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Time</th>
            </tr>
          </thead>
          <tbody>
            {sleepingBags.map((bag) => (
              <tr key={bag.id} className="border-b border-border/50 hover:bg-white/[0.02] transition-colors">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-bg-secondary flex items-center justify-center text-xs font-medium text-text-secondary">
                      {bag.from[0]}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-text-primary">{bag.from}</div>
                      <div className="text-[10px] font-mono text-text-muted">{bag.fromSteamId}</div>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-accent-blue/20 flex items-center justify-center text-xs font-medium text-accent-blue">
                      {bag.to[0]}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-text-primary">{bag.to}</div>
                      <div className="text-[10px] font-mono text-text-muted">{bag.toSteamId}</div>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-1.5">
                    <BedDouble className="w-3.5 h-3.5 text-text-muted" />
                    <span className="text-sm text-text-secondary">{bag.bagName}</span>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-text-muted" />
                    <span className="text-xs font-mono text-text-muted">{bag.coordinates}</span>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <span className="text-sm text-text-secondary">{bag.server}</span>
                </td>
                <td className="px-5 py-3.5">
                  <span className="text-sm text-text-muted">{bag.time}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
