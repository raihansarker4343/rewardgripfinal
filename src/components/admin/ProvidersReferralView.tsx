"use client";

import { useState } from "react";
import { Plus, Tag, Users, Wrench } from "lucide-react";
import { AdminStatusBadge } from "@/components/admin/AdminIcons";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Label } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useAppState } from "@/context/app-state-context";
import { formatCurrency } from "@/lib/utils";

export function ProvidersReferralView() {
  const {
    providers,
    promoCodes,
    platformSettings,
    referrals,
    toggleProvider,
    updateProviderCommission,
    updatePlatformSettings,
    createPromoCode,
    togglePromoCode,
  } = useAppState();

  const [refPct, setRefPct] = useState(
    String(platformSettings.referral_commission_pct)
  );
  const [refBonus, setRefBonus] = useState(
    (platformSettings.referral_signup_bonus_cents / 100).toFixed(2)
  );
  const [promoCode, setPromoCode] = useState("");
  const [promoBonus, setPromoBonus] = useState("1.50");
  const [promoMaxUses, setPromoMaxUses] = useState("250");
  const [promoExpiry, setPromoExpiry] = useState("2026-12-31");

  const handleSaveReferralSettings = async (e: React.FormEvent) => {
    e.preventDefault();
    await updatePlatformSettings({
      referral_commission_pct: Math.max(
        0,
        Math.min(50, parseInt(refPct || "10", 10))
      ),
      referral_signup_bonus_cents: Math.max(
        0,
        Math.round(parseFloat(refBonus || "1.5") * 100)
      ),
    });
  };

  const handleCreatePromo = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!promoCode.trim()) return;
    await createPromoCode({
      code: promoCode.trim(),
      bonus_cents: Math.max(25, Math.round(parseFloat(promoBonus || "1") * 100)),
      max_uses: Math.max(1, parseInt(promoMaxUses || "100", 10)),
      expires_at: promoExpiry ? new Date(promoExpiry).toISOString() : null,
    });
    setPromoCode("");
  };

  return (
    <div className="space-y-6">
      {/* Survey & Offerwall Providers */}
      <Card className="pp-shadow-soft">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wrench className="h-5 w-5 text-[#C5A059]" /> Survey & Offerwall
            Providers
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {providers.map((p) => (
            <div
              key={p.id}
              className="flex flex-col justify-between gap-4 rounded-2xl border border-[#E5E7EB] p-4 sm:flex-row sm:items-center"
            >
              <div>
                <div className="flex items-center gap-2.5">
                  <p className="font-outfit font-bold text-[#111827]">
                    {p.name}
                  </p>
                  <AdminStatusBadge
                    status={
                      p.maintenance_mode
                        ? "waiting"
                        : p.is_active
                          ? "active"
                          : "closed"
                    }
                  />
                </div>
                <p className="text-xs text-[#4B5563]">
                  {p.total_completions.toLocaleString()} completions · Payout
                  share: <strong>{p.commission_pct}%</strong>
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <div className="flex items-center gap-2 text-xs">
                  <span className="font-semibold text-[#4B5563]">
                    Commission %
                  </span>
                  <Input
                    type="number"
                    min={10}
                    max={95}
                    value={p.commission_pct}
                    onChange={(e) =>
                      void updateProviderCommission(
                        p.id,
                        Math.max(10, Math.min(95, Number(e.target.value) || 70))
                      )
                    }
                    className="h-9 w-20 text-center font-bold"
                  />
                </div>

                <label className="flex items-center gap-2 text-xs font-semibold text-[#4B5563]">
                  Maintenance
                  <Switch
                    checked={p.maintenance_mode}
                    onCheckedChange={(v) =>
                      void toggleProvider(p.id, "maintenance_mode", v)
                    }
                  />
                </label>

                <label className="flex items-center gap-2 text-xs font-semibold text-[#111827]">
                  Enabled
                  <Switch
                    checked={p.is_active}
                    onCheckedChange={(v) =>
                      void toggleProvider(p.id, "is_active", v)
                    }
                  />
                </label>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Referral Settings + Promo Code Generator */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <Card className="pp-shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Users className="h-5 w-5 text-[#C5A059]" /> Referral System
              Control
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <form onSubmit={handleSaveReferralSettings} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="ref-pct">Commission (%)</Label>
                  <Input
                    id="ref-pct"
                    type="number"
                    value={refPct}
                    onChange={(e) => setRefPct(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="ref-bonus">Signup Bonus ($)</Label>
                  <Input
                    id="ref-bonus"
                    type="number"
                    step="0.25"
                    value={refBonus}
                    onChange={(e) => setRefBonus(e.target.value)}
                  />
                </div>
              </div>
              <Button type="submit" size="sm">
                Update Referral Rules
              </Button>
            </form>

            <div className="border-t border-[#E5E7EB] pt-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
                Recent Referral Activity ({referrals.length})
              </p>
              <div className="mt-2.5 space-y-2">
                {referrals.map((r) => (
                  <div
                    key={r.id}
                    className="flex items-center justify-between rounded-xl border border-[#E5E7EB] px-3 py-2 text-xs"
                  >
                    <span className="font-medium text-[#111827]">
                      {r.referred_email}
                    </span>
                    <span className="font-bold text-[#8A6A28]">
                      {formatCurrency(r.bonus_cents)} ·{" "}
                      {r.claimed ? "Claimed" : "Unclaimed"}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="pp-shadow-soft">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Tag className="h-5 w-5 text-[#C5A059]" /> Promo / Gift Code
              Generator
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-5">
            <form onSubmit={handleCreatePromo} className="space-y-3">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="promo-code">Code</Label>
                  <Input
                    id="promo-code"
                    placeholder="e.g., PEARL500"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="promo-bonus">Bonus ($)</Label>
                  <Input
                    id="promo-bonus"
                    type="number"
                    step="0.25"
                    value={promoBonus}
                    onChange={(e) => setPromoBonus(e.target.value)}
                    required
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1.5">
                  <Label htmlFor="promo-uses">Max Uses</Label>
                  <Input
                    id="promo-uses"
                    type="number"
                    value={promoMaxUses}
                    onChange={(e) => setPromoMaxUses(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-1.5">
                  <Label htmlFor="promo-exp">Expires</Label>
                  <Input
                    id="promo-exp"
                    type="date"
                    value={promoExpiry}
                    onChange={(e) => setPromoExpiry(e.target.value)}
                  />
                </div>
              </div>
              <Button type="submit" size="sm" variant="gold">
                <Plus className="h-4 w-4" /> Generate Promo Code
              </Button>
            </form>

            <div className="space-y-2 border-t border-[#E5E7EB] pt-4">
              {promoCodes.map((pc) => (
                <div
                  key={pc.id}
                  className="flex items-center justify-between rounded-xl border border-[#E5E7EB] px-3.5 py-2.5 text-xs"
                >
                  <div>
                    <p className="font-mono font-bold text-[#1E1B4B]">
                      {pc.code}{" "}
                      <span className="font-sans text-[#4B5563]">
                        (+{formatCurrency(pc.bonus_cents)})
                      </span>
                    </p>
                    <p className="text-[#6B7280]">
                      Uses: {pc.uses_count}/{pc.max_uses}
                    </p>
                  </div>
                  <Switch
                    checked={pc.is_active}
                    onCheckedChange={(v) => void togglePromoCode(pc.id, v)}
                  />
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
