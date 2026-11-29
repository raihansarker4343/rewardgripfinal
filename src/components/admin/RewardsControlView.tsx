"use client";

import { useState } from "react";
import { Plus, SlidersHorizontal } from "lucide-react";
import { AdminStatusBadge } from "@/components/admin/AdminIcons";
import { RewardItemBadge } from "@/components/illustrations";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input, Label } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { useAppState } from "@/context/app-state-context";
import { formatCurrency } from "@/lib/utils";
import type { Reward, RewardCategory } from "@/types/database";

export function RewardsControlView() {
  const {
    rewards,
    toggleRewardActive,
    updateRewardThreshold,
    addRewardItem,
  } = useAppState();

  const [addOpen, setAddOpen] = useState(false);
  const [editTarget, setEditTarget] = useState<Reward | null>(null);
  const [minUsd, setMinUsd] = useState("5.00");
  const [maxUsd, setMaxUsd] = useState("100.00");

  const [newName, setNewName] = useState("");
  const [newProvider, setNewProvider] = useState("");
  const [newCategory, setNewCategory] = useState<RewardCategory>("cash");
  const [newMin, setNewMin] = useState("5.00");
  const [newMax, setNewMax] = useState("100.00");
  const [newDelivery, setNewDelivery] = useState("Instant");

  const openEdit = (r: Reward) => {
    setEditTarget(r);
    setMinUsd((r.min_cents / 100).toFixed(2));
    setMaxUsd((r.max_cents / 100).toFixed(2));
  };

  const handleSaveThreshold = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editTarget) return;
    const minCents = Math.max(100, Math.round(parseFloat(minUsd || "5") * 100));
    const maxCents = Math.max(
      minCents,
      Math.round(parseFloat(maxUsd || "100") * 100)
    );
    await updateRewardThreshold(editTarget.id, minCents, maxCents);
    setEditTarget(null);
  };

  const handleAddReward = async (e: React.FormEvent) => {
    e.preventDefault();
    const minCents = Math.max(100, Math.round(parseFloat(newMin || "5") * 100));
    const maxCents = Math.max(
      minCents,
      Math.round(parseFloat(newMax || "100") * 100)
    );
    await addRewardItem({
      name: newName.trim(),
      provider: newProvider.trim(),
      category: newCategory,
      min_cents: minCents,
      max_cents: maxCents,
      denominations_cents: [minCents, minCents * 2, Math.min(maxCents, minCents * 5)],
      delivery_estimate: newDelivery.trim() || "Instant",
      accent_color: "#1E1B4B",
    });
    setAddOpen(false);
    setNewName("");
    setNewProvider("");
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="font-outfit text-lg font-bold text-[#111827]">
            Rewards Catalog Control ({rewards.length})
          </h2>
          <p className="text-xs text-[#4B5563]">
            Toggling any reward off immediately hides it from the user-facing{" "}
            <code>/cashout</code> page.
          </p>
        </div>
        <Button size="sm" onClick={() => setAddOpen(true)}>
          <Plus className="h-4 w-4" /> Add Reward Item
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {rewards.map((r) => (
          <Card
            key={r.id}
            className={`pp-shadow-soft transition-opacity ${
              r.is_active ? "opacity-100" : "opacity-70"
            }`}
          >
            <CardHeader className="flex flex-row items-start justify-between gap-3 pb-3">
              <div className="flex items-center gap-3">
                <RewardItemBadge
                  provider={r.provider}
                  category={r.category}
                  className="h-10 w-10"
                />
                <div>
                  <CardTitle className="text-base">{r.name}</CardTitle>
                  <p className="text-xs text-[#4B5563]">
                    {r.provider} · {r.category.replace("_", " ")}
                  </p>
                </div>
              </div>
              <Switch
                checked={r.is_active}
                onCheckedChange={(val) => void toggleRewardActive(r.id, val)}
              />
            </CardHeader>
            <CardContent className="flex items-center justify-between border-t border-[#F3F4F6] pt-3.5 text-xs">
              <div>
                <p className="font-semibold text-[#111827]">
                  {formatCurrency(r.min_cents)} – {formatCurrency(r.max_cents)}
                </p>
                <p className="text-[#6B7280]">{r.delivery_estimate}</p>
              </div>
              <div className="flex items-center gap-2">
                <AdminStatusBadge
                  status={r.is_active ? "active" : "closed"}
                />
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => openEdit(r)}
                  className="h-8 px-2.5"
                >
                  <SlidersHorizontal className="h-3.5 w-3.5" />
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Edit Threshold Modal */}
      <Dialog open={Boolean(editTarget)} onOpenChange={() => setEditTarget(null)}>
        <DialogContent>
          {editTarget && (
            <>
              <DialogHeader>
                <DialogTitle>Edit {editTarget.name}</DialogTitle>
                <DialogDescription>
                  Adjust minimum and maximum payout limits.
                </DialogDescription>
              </DialogHeader>
              <form onSubmit={handleSaveThreshold} className="space-y-4">
                <div className="grid grid-cols-2 gap-3">
                  <div className="space-y-1.5">
                    <Label htmlFor="edit-min">Min (USD)</Label>
                    <Input
                      id="edit-min"
                      type="number"
                      step="0.5"
                      min="1"
                      value={minUsd}
                      onChange={(e) => setMinUsd(e.target.value)}
                      required
                    />
                  </div>
                  <div className="space-y-1.5">
                    <Label htmlFor="edit-max">Max (USD)</Label>
                    <Input
                      id="edit-max"
                      type="number"
                      step="1"
                      min="1"
                      value={maxUsd}
                      onChange={(e) => setMaxUsd(e.target.value)}
                      required
                    />
                  </div>
                </div>
                <Button type="submit" className="w-full">
                  Save Limits
                </Button>
              </form>
            </>
          )}
        </DialogContent>
      </Dialog>

      {/* Add Reward Modal */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add New Reward Item</DialogTitle>
            <DialogDescription>
              Publish a new payout option to the rewards catalog.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleAddReward} className="space-y-4">
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="new-reward-name">Reward Name</Label>
                <Input
                  id="new-reward-name"
                  placeholder="e.g., Ethereum (ETH)"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="new-reward-provider">Provider</Label>
                <Input
                  id="new-reward-provider"
                  placeholder="e.g., Ethereum"
                  value={newProvider}
                  onChange={(e) => setNewProvider(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="grid grid-cols-3 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="new-reward-cat">Category</Label>
                <select
                  id="new-reward-cat"
                  value={newCategory}
                  onChange={(e) =>
                    setNewCategory(e.target.value as RewardCategory)
                  }
                  className="h-11 w-full rounded-xl border border-[#E5E7EB] bg-white px-3 text-sm"
                >
                  <option value="cash">Cash</option>
                  <option value="gift_cards">Gift Cards</option>
                  <option value="credit_card">Credit Card</option>
                  <option value="donations">Donations</option>
                </select>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="new-reward-min">Min ($)</Label>
                <Input
                  id="new-reward-min"
                  type="number"
                  step="0.5"
                  value={newMin}
                  onChange={(e) => setNewMin(e.target.value)}
                  required
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="new-reward-max">Max ($)</Label>
                <Input
                  id="new-reward-max"
                  type="number"
                  step="1"
                  value={newMax}
                  onChange={(e) => setNewMax(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="new-reward-deliv">Delivery Estimate</Label>
              <Input
                id="new-reward-deliv"
                value={newDelivery}
                onChange={(e) => setNewDelivery(e.target.value)}
              />
            </div>
            <Button type="submit" className="w-full">
              Add to Catalog
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
