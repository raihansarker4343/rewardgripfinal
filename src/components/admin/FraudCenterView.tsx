"use client";

import { useMemo, useState } from "react";
import { Ban, Eye, Globe, ShieldAlert } from "lucide-react";
import {
  AdminEmptyStateArt,
  AdminStatusBadge,
} from "@/components/admin/AdminIcons";
import { User360Drawer } from "@/components/admin/User360Drawer";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useAppState } from "@/context/app-state-context";
import type { Profile } from "@/types/database";

export function FraudCenterView() {
  const { adminUsers, loginLogs, toggleUserBan } = useAppState();
  const [inspectUser, setInspectUser] = useState<Profile | null>(null);

  const duplicateIps = useMemo(() => {
    const map = new Map<string, Profile[]>();
    for (const u of adminUsers) {
      if (!u.last_ip) continue;
      const list = map.get(u.last_ip) ?? [];
      list.push(u);
      map.set(u.last_ip, list);
    }
    return Array.from(map.entries()).filter(([, users]) => users.length > 1);
  }, [adminUsers]);

  const flaggedUsers = useMemo(
    () =>
      adminUsers.filter(
        (u) => u.is_vpn_flagged || (u.risk_score ?? 0) >= 60
      ),
    [adminUsers]
  );

  return (
    <div className="space-y-6">
      {/* Duplicate IP Detection */}
      <Card className="pp-shadow-soft">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-[#C5A059]" /> Duplicate IP Clusters (
            {duplicateIps.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {duplicateIps.length === 0 ? (
            <div className="py-6 text-center">
              <AdminEmptyStateArt variant="security" className="mx-auto" />
              <p className="mt-2 text-sm text-[#4B5563]">
                No shared IP clusters detected.
              </p>
            </div>
          ) : (
            duplicateIps.map(([ip, users]) => (
              <div
                key={ip}
                className="flex flex-col justify-between gap-3 rounded-2xl border border-amber-200 bg-amber-50/50 p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <p className="font-outfit text-sm font-bold text-[#111827]">
                    Shared IP: {ip} ({users.length} accounts)
                  </p>
                  <p className="text-xs text-[#4B5563]">
                    Accounts:{" "}
                    {users.map((u) => `${u.display_name} (${u.email})`).join(", ")}
                  </p>
                </div>
                <AdminStatusBadge status="flagged" />
              </div>
            ))
          )}
        </CardContent>
      </Card>

      {/* Flagged / VPN Accounts Queue */}
      <Card className="pp-shadow-soft">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldAlert className="h-5 w-5 text-[#C5A059]" /> VPN / Proxy &
            High-Risk Alerts ({flaggedUsers.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {flaggedUsers.map((u) => {
            const latestLog = loginLogs.find((l) => l.user_id === u.id);
            return (
              <div
                key={u.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E5E7EB] bg-white p-4 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <p className="font-outfit font-bold text-[#111827]">
                      {u.display_name}
                    </p>
                    <AdminStatusBadge
                      status={u.is_banned ? "banned" : "flagged"}
                    />
                  </div>
                  <p className="mt-1 text-xs text-[#4B5563]">
                    {u.email} · IP: {u.last_ip ?? "—"} · ISP:{" "}
                    {latestLog?.isp ?? "Datacenter / Proxy"}
                    {typeof (u.last_latency_ms ?? latestLog?.latency_ms) === "number"
                      ? ` · RTT: ${u.last_latency_ms ?? latestLog?.latency_ms}ms`
                      : ""}
                    {typeof (u.last_speed_mbps ?? latestLog?.speed_mbps) === "number"
                      ? ` · ${u.last_speed_mbps ?? latestLog?.speed_mbps} Mbps`
                      : ""}{" "}
                    · Risk: <strong>{u.risk_score ?? 80}/100</strong>
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setInspectUser(u)}
                  >
                    <Eye className="h-3.5 w-3.5" /> Inspect 360°
                  </Button>
                  <Button
                    size="sm"
                    variant={u.is_banned ? "outline" : "danger"}
                    onClick={() =>
                      void toggleUserBan(
                        u.id,
                        !u.is_banned,
                        "Flagged VPN / Proxy datacenter activity"
                      )
                    }
                  >
                    <Ban className="h-3.5 w-3.5" />{" "}
                    {u.is_banned ? "Unban" : "Ban"}
                  </Button>
                </div>
              </div>
            );
          })}
        </CardContent>
      </Card>

      <User360Drawer user={inspectUser} onClose={() => setInspectUser(null)} />
    </div>
  );
}
