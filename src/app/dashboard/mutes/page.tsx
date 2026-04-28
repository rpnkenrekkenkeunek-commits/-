"use client";

import { VolumeX, Plus, Clock } from "lucide-react";

const mutes = [
  { id: 1, player: "SpamBot_123", steamId: "76561199999999906", reason: "Spam in chat", duration: "24h", mutedBy: "Moderator_2", time: "2024-03-15 12:00", remaining: "18h 30m" },
  { id: 2, player: "ToxicPlayer", steamId: "76561199999999903", reason: "Toxic behavior", duration: "48h", mutedBy: "Admin", time: "2024-03-14 20:00", remaining: "26h 00m" },
  { id: 3, player: "AdvertiserX", steamId: "76561199999999907", reason: "Advertising other servers", duration: "Permanent", mutedBy: "Admin", time: "2024-03-13 15:30", remaining: "Permanent" },
  { id: 4, player: "FloodKing", steamId: "76561199999999908", reason: "Chat flooding", duration: "12h", mutedBy: "Moderator_1", time: "2024-03-15 08:00", remaining: "2h 15m" },
];

export default function MutesPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Mutes</h1>
          <p className="text-sm text-text-secondary mt-1">{mutes.length} active mutes</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-warning hover:bg-warning/90 text-white rounded-lg text-sm font-medium transition-colors">
          <Plus className="w-4 h-4" />
          Add mute
        </button>
      </div>

      <div className="rounded-xl border border-border overflow-hidden bg-bg-card backdrop-blur-xl">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Player</th>
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Reason</th>
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Duration</th>
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Remaining</th>
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Muted by</th>
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Date</th>
            </tr>
          </thead>
          <tbody>
            {mutes.map((mute) => (
              <tr key={mute.id} className="border-b border-border/50 hover:bg-white/[0.02] transition-colors">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-warning/20 flex items-center justify-center">
                      <VolumeX className="w-4 h-4 text-warning" />
                    </div>
                    <div>
                      <div className="text-sm font-medium text-text-primary">{mute.player}</div>
                      <div className="text-xs font-mono text-text-muted">{mute.steamId}</div>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <span className="text-sm text-text-secondary">{mute.reason}</span>
                </td>
                <td className="px-5 py-3.5">
                  <span className="text-sm text-text-secondary">{mute.duration}</span>
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5 text-text-muted" />
                    <span className={`text-sm ${mute.remaining === "Permanent" ? "text-danger font-medium" : "text-warning"}`}>
                      {mute.remaining}
                    </span>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <span className="text-sm text-text-secondary">{mute.mutedBy}</span>
                </td>
                <td className="px-5 py-3.5">
                  <span className="text-sm text-text-muted">{mute.time}</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
