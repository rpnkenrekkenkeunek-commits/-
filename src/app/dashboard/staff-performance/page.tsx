"use client";

import { TrendingUp, Award, Clock, Shield } from "lucide-react";

const staff = [
  { name: "Admin", role: "Super Admin", actions: 342, bans: 45, kicks: 23, mutes: 12, inspections: 34, reportsHandled: 89, avgResponseTime: "3m 12s", lastActive: "Online now" },
  { name: "Moderator_1", role: "Moderator", actions: 234, bans: 23, kicks: 45, mutes: 34, inspections: 12, reportsHandled: 67, avgResponseTime: "5m 45s", lastActive: "Online now" },
  { name: "Moderator_2", role: "Moderator", actions: 189, bans: 12, kicks: 34, mutes: 56, inspections: 8, reportsHandled: 45, avgResponseTime: "8m 20s", lastActive: "2h ago" },
  { name: "Helper_1", role: "Helper", actions: 89, bans: 0, kicks: 12, mutes: 23, inspections: 0, reportsHandled: 34, avgResponseTime: "12m 05s", lastActive: "5h ago" },
];

export default function StaffPerformancePage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Staff Performance</h1>
          <p className="text-sm text-text-secondary mt-1">Track moderator actions and efficiency</p>
        </div>
      </div>

      {/* Summary */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <div className="rounded-xl border border-border bg-bg-card backdrop-blur-xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <Shield className="w-4 h-4 text-accent-blue" />
            <span className="text-xs text-text-muted">Total Actions</span>
          </div>
          <div className="text-2xl font-bold">854</div>
        </div>
        <div className="rounded-xl border border-border bg-bg-card backdrop-blur-xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <TrendingUp className="w-4 h-4 text-success" />
            <span className="text-xs text-text-muted">Reports Handled</span>
          </div>
          <div className="text-2xl font-bold">235</div>
        </div>
        <div className="rounded-xl border border-border bg-bg-card backdrop-blur-xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <Clock className="w-4 h-4 text-warning" />
            <span className="text-xs text-text-muted">Avg Response</span>
          </div>
          <div className="text-2xl font-bold">7m 20s</div>
        </div>
        <div className="rounded-xl border border-border bg-bg-card backdrop-blur-xl p-5">
          <div className="flex items-center gap-2 mb-2">
            <Award className="w-4 h-4 text-accent-blue" />
            <span className="text-xs text-text-muted">Active Staff</span>
          </div>
          <div className="text-2xl font-bold">4</div>
        </div>
      </div>

      {/* Staff Table */}
      <div className="rounded-xl border border-border overflow-hidden bg-bg-card backdrop-blur-xl">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Staff</th>
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Actions</th>
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Bans</th>
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Kicks</th>
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Mutes</th>
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Reports</th>
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Avg Response</th>
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Last Active</th>
            </tr>
          </thead>
          <tbody>
            {staff.map((member, idx) => (
              <tr key={idx} className="border-b border-border/50 hover:bg-white/[0.02] transition-colors">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-accent-blue/20 flex items-center justify-center text-xs font-medium text-accent-blue">
                      {member.name[0]}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-text-primary">{member.name}</div>
                      <div className="text-xs text-text-muted">{member.role}</div>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5"><span className="text-sm font-semibold text-text-primary">{member.actions}</span></td>
                <td className="px-5 py-3.5"><span className="text-sm text-text-secondary">{member.bans}</span></td>
                <td className="px-5 py-3.5"><span className="text-sm text-text-secondary">{member.kicks}</span></td>
                <td className="px-5 py-3.5"><span className="text-sm text-text-secondary">{member.mutes}</span></td>
                <td className="px-5 py-3.5"><span className="text-sm text-text-secondary">{member.reportsHandled}</span></td>
                <td className="px-5 py-3.5"><span className="text-sm text-text-secondary">{member.avgResponseTime}</span></td>
                <td className="px-5 py-3.5">
                  <span className={`text-sm ${member.lastActive === "Online now" ? "text-success" : "text-text-muted"}`}>
                    {member.lastActive}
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
