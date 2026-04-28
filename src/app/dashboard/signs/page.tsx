"use client";

import { Trash2, Star, Image } from "lucide-react";

const signs = [
  { id: 1, player: "AK47_Master", steamId: "76561198567890123", server: "Modded 2x", location: "X: 1245, Y: 25, Z: -892", time: "10:05:30", type: "Large Sign" },
  { id: 2, player: "BaseBuilder_Pro", steamId: "76561198678901234", server: "Vanilla", location: "X: -567, Y: 30, Z: 1234", time: "09:45:15", type: "Small Sign" },
  { id: 3, player: "xXDestroyerXx", steamId: "76561198345678901", server: "Vanilla", location: "X: 890, Y: 18, Z: -345", time: "09:30:00", type: "Picture Frame" },
  { id: 4, player: "NightWolf_RU", steamId: "76561198234567890", server: "Modded 2x", location: "X: -123, Y: 22, Z: 567", time: "08:55:45", type: "Large Sign" },
  { id: 5, player: "ShadowHunter", steamId: "76561198045678901", server: "Main", location: "X: 456, Y: 15, Z: -234", time: "08:30:00", type: "Sign Post" },
  { id: 6, player: "CraftMaster", steamId: "76561198890123456", server: "Modded 2x", location: "X: 789, Y: 28, Z: 901", time: "08:10:15", type: "Large Sign" },
];

export default function SignsPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Drawings</h1>
          <p className="text-sm text-text-secondary mt-1">Review and moderate sign content across all servers</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {signs.map((sign) => (
          <div key={sign.id} className="rounded-xl border border-border bg-bg-card backdrop-blur-xl overflow-hidden hover:border-border-hover transition-all">
            <div className="aspect-video bg-bg-secondary flex items-center justify-center">
              <div className="text-center">
                <Image className="w-8 h-8 text-text-muted mx-auto mb-2" aria-hidden="true" />
                <span className="text-xs text-text-muted">{sign.type}</span>
              </div>
            </div>
            <div className="p-4">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-6 h-6 rounded bg-bg-secondary flex items-center justify-center text-[10px] font-medium text-text-secondary">
                    {sign.player[0]}
                  </div>
                  <span className="text-sm font-medium text-text-primary">{sign.player}</span>
                </div>
                <span className="text-xs text-text-muted">{sign.time}</span>
              </div>
              <div className="text-xs text-text-muted mb-3">
                <div>{sign.server} · {sign.location}</div>
              </div>
              <div className="flex items-center gap-2">
                <button className="flex items-center gap-1 px-2.5 py-1.5 bg-danger/20 text-danger rounded-lg text-xs font-medium hover:bg-danger/30 transition-colors">
                  <Trash2 className="w-3 h-3" /> Delete
                </button>
                <button className="flex items-center gap-1 px-2.5 py-1.5 bg-warning/20 text-warning rounded-lg text-xs font-medium hover:bg-warning/30 transition-colors">
                  <Star className="w-3 h-3" /> Favorite
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
