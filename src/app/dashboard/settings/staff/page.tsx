"use client";

import { UserPlus, Shield, Edit, Trash2 } from "lucide-react";

const staffMembers = [
  { name: "Admin", email: "admin@rustpanel.com", role: "Super Admin", permissions: "Full access", joinedAt: "2024-01-01", status: "active" },
  { name: "Moderator_1", email: "mod1@rustpanel.com", role: "Moderator", permissions: "Ban, Kick, Mute, Reports, Inspections", joinedAt: "2024-01-15", status: "active" },
  { name: "Moderator_2", email: "mod2@rustpanel.com", role: "Moderator", permissions: "Ban, Kick, Mute, Reports", joinedAt: "2024-02-01", status: "active" },
  { name: "Helper_1", email: "helper1@rustpanel.com", role: "Helper", permissions: "Reports, Chat", joinedAt: "2024-03-01", status: "active" },
];

const roles = [
  { name: "Super Admin", description: "Full access to all features", color: "bg-danger/20 text-danger" },
  { name: "Moderator", description: "Can ban, kick, mute, handle reports and inspections", color: "bg-warning/20 text-warning" },
  { name: "Helper", description: "Can view reports and monitor chat", color: "bg-info/20 text-info" },
];

export default function StaffSettingsPage() {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="text-2xl font-bold">Staff Management</h1>
          <p className="text-sm text-text-secondary mt-1">Manage team members, roles, and permissions</p>
        </div>
        <button className="flex items-center gap-2 px-4 py-2.5 bg-accent-blue hover:bg-accent-blue-hover text-white rounded-lg text-sm font-medium transition-colors">
          <UserPlus className="w-4 h-4" />
          Invite member
        </button>
      </div>

      {/* Roles */}
      <div className="mb-6">
        <h3 className="text-sm font-semibold mb-3">Roles</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
          {roles.map((role) => (
            <div key={role.name} className="rounded-xl border border-border bg-bg-card backdrop-blur-xl p-4">
              <div className="flex items-center gap-2 mb-2">
                <Shield className="w-4 h-4 text-accent-blue" />
                <span className={`px-2 py-0.5 rounded text-xs font-medium ${role.color}`}>{role.name}</span>
              </div>
              <p className="text-xs text-text-muted">{role.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Staff Table */}
      <div className="rounded-xl border border-border overflow-hidden bg-bg-card backdrop-blur-xl">
        <table className="w-full">
          <thead>
            <tr className="border-b border-border">
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Member</th>
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Role</th>
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Permissions</th>
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Joined</th>
              <th className="px-5 py-3.5 text-left text-xs font-medium text-text-muted uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody>
            {staffMembers.map((member, idx) => (
              <tr key={idx} className="border-b border-border/50 hover:bg-white/[0.02] transition-colors">
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-lg bg-accent-blue/20 flex items-center justify-center text-xs font-medium text-accent-blue">
                      {member.name[0]}
                    </div>
                    <div>
                      <div className="text-sm font-medium text-text-primary">{member.name}</div>
                      <div className="text-xs text-text-muted">{member.email}</div>
                    </div>
                  </div>
                </td>
                <td className="px-5 py-3.5">
                  <span className={`px-2.5 py-1 rounded-md text-xs font-medium ${
                    member.role === "Super Admin" ? "bg-danger/15 text-danger" :
                    member.role === "Moderator" ? "bg-warning/15 text-warning" :
                    "bg-info/15 text-info"
                  }`}>
                    {member.role}
                  </span>
                </td>
                <td className="px-5 py-3.5">
                  <span className="text-sm text-text-secondary">{member.permissions}</span>
                </td>
                <td className="px-5 py-3.5">
                  <span className="text-sm text-text-muted">{member.joinedAt}</span>
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <button className="p-1.5 rounded-lg hover:bg-white/5 text-text-muted hover:text-text-primary transition-colors">
                      <Edit className="w-4 h-4" />
                    </button>
                    {member.role !== "Super Admin" && (
                      <button className="p-1.5 rounded-lg hover:bg-danger/10 text-text-muted hover:text-danger transition-colors">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
