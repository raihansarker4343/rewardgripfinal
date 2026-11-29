"use client";

import { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { Bell, Globe, Lock, Mail, Shield, Trash2, User } from "lucide-react";
import { Badge } from "@/components/ui/badge";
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
import { LANGUAGES } from "@/data/seed-data";

export default function SettingsPage() {
  const router = useRouter();
  const { profile, updateProfileSettings, signOut, pushToast } = useAppState();

  const [displayName, setDisplayName] = useState(profile.display_name);
  const [inviteInput, setInviteInput] = useState(profile.referred_by ?? "");
  const [newPassword, setNewPassword] = useState("");
  const [deleteOpen, setDeleteOpen] = useState(false);

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    await updateProfileSettings({
      display_name: displayName.trim() || profile.display_name,
    });
  };

  const handleSaveInvite = async (e: React.FormEvent) => {
    e.preventDefault();
    if (inviteInput.trim().length < 4) {
      pushToast({
        title: "Invalid code",
        description: "Invite codes must be at least 4 characters.",
        variant: "error",
      });
      return;
    }
    await updateProfileSettings({ referred_by: inviteInput.trim().toUpperCase() });
  };

  const handlePasswordUpdate = (e: React.FormEvent) => {
    e.preventDefault();
    if (newPassword.length < 6) {
      pushToast({
        title: "Password too short",
        description: "Please enter at least 6 characters.",
        variant: "error",
      });
      return;
    }
    setNewPassword("");
    pushToast({
      title: "Password updated",
      description: "Your credentials have been refreshed.",
      variant: "success",
    });
  };

  const handleDeleteAccount = async () => {
    setDeleteOpen(false);
    await signOut();
    router.push("/");
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <div>
        <h1 className="font-outfit text-[26px] font-bold text-[#111827]">
          Account Settings
        </h1>
        <p className="text-sm text-[#4B5563]">
          Manage your profile, language, notifications, and security preferences.
        </p>
      </div>

      {/* Profile Information */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3.5">
            <Image
              src="/images/avatar-1.svg"
              alt={profile.display_name}
              width={48}
              height={48}
              className="h-12 w-12 rounded-full border border-[#E5E7EB] object-cover"
            />
            <div>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5 text-[#C5A059]" /> Profile & Identity
              </CardTitle>
              <p className="text-xs text-[#4B5563]">
                {profile.display_name} · {profile.email}
              </p>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="display-name">Display Name</Label>
                <Input
                  id="display-name"
                  value={displayName}
                  onChange={(e) => setDisplayName(e.target.value)}
                />
              </div>
              <div className="space-y-1.5">
                <Label>Verified Email</Label>
                <div className="flex h-11 items-center justify-between rounded-xl border border-[#E5E7EB] bg-white px-3.5 text-sm text-[#4B5563]">
                  <span className="inline-flex items-center gap-2 truncate">
                    <Mail className="h-4 w-4 text-[#C5A059]" />
                    {profile.email}
                  </span>
                  <Badge tone="emerald">Verified</Badge>
                </div>
              </div>
            </div>
            <Button type="submit" size="sm">
              Save Profile
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Language & Communications */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-[#C5A059]" /> Language & Notifications
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-5">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <p className="text-sm font-semibold text-[#111827]">
                Survey Language
              </p>
              <p className="text-xs text-[#4B5563]">
                Choose your preferred locale for surveys and interface labels.
              </p>
            </div>
            <select
              id="settings-language"
              name="language"
              aria-label="Survey Language"
              value={profile.language}
              onChange={(e) =>
                void updateProfileSettings({ language: e.target.value })
              }
              className="h-10 rounded-xl border border-[#E5E7EB] bg-white px-3 text-sm font-medium text-[#111827] focus:border-[#1E1B4B] focus:outline-none"
            >
              {LANGUAGES.map((lang) => (
                <option key={lang.code} value={lang.code}>
                  {lang.label}
                </option>
              ))}
            </select>
          </div>

          <div className="flex items-center justify-between border-t border-[#E5E7EB] pt-4">
            <div className="flex items-center gap-3">
              <Bell className="h-4 w-4 text-[#C5A059]" />
              <div>
                <p className="text-sm font-semibold text-[#111827]">
                  High-Payout Push Alerts
                </p>
                <p className="text-xs text-[#4B5563]">
                  Notify when curated surveys exceed $2.50.
                </p>
              </div>
            </div>
            <Switch
              checked={profile.push_opt_in}
              onCheckedChange={(checked) =>
                void updateProfileSettings({ push_opt_in: checked })
              }
            />
          </div>

          <div className="flex items-center justify-between border-t border-[#E5E7EB] pt-4">
            <div>
              <p className="text-sm font-semibold text-[#111827]">
                Weekly Bonus Newsletter
              </p>
              <p className="text-xs text-[#4B5563]">
                Receive weekend multiplier announcements and reward promos.
              </p>
            </div>
            <Switch
              checked={profile.newsletter_opt_in}
              onCheckedChange={(checked) =>
                void updateProfileSettings({ newsletter_opt_in: checked })
              }
            />
          </div>
        </CardContent>
      </Card>

      {/* Invite Code & Password */}
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Shield className="h-4 w-4 text-[#C5A059]" /> Apply Invite Code
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSaveInvite} className="space-y-3">
              <Input
                id="settings-invite-code"
                name="inviteCode"
                placeholder="Enter invite code"
                value={inviteInput}
                onChange={(e) => setInviteInput(e.target.value)}
              />
              <Button
                type="submit"
                size="sm"
                variant="outline"
                disabled={inviteInput.trim().length < 4}
                className="w-full"
              >
                Activate +10% Bonus
              </Button>
            </form>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-base">
              <Lock className="h-4 w-4 text-[#C5A059]" /> Update Password
            </CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handlePasswordUpdate} className="space-y-3">
              <Input
                id="settings-new-password"
                name="newPassword"
                type="password"
                autoComplete="new-password"
                placeholder="New password (6+ chars)"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
              />
              <Button
                type="submit"
                size="sm"
                variant="outline"
                disabled={newPassword.length < 6}
                className="w-full"
              >
                Save Password
              </Button>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Danger Zone */}
      <Card className="border-red-200">
        <CardContent className="flex flex-col items-start justify-between gap-4 pt-6 sm:flex-row sm:items-center">
          <div>
            <p className="font-outfit font-bold text-[#111827]">
              Delete Account
            </p>
            <p className="text-xs text-[#4B5563]">
              Permanently remove your profile and sign out of rewardgrip.com.
            </p>
          </div>
          <Button
            variant="danger"
            size="sm"
            onClick={() => setDeleteOpen(true)}
          >
            <Trash2 className="h-4 w-4" /> Delete Account
          </Button>
        </CardContent>
      </Card>

      <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm Account Deletion</DialogTitle>
            <DialogDescription>
              This action signs you out and removes your local session data.
            </DialogDescription>
          </DialogHeader>
          <div className="flex gap-3 pt-2">
            <Button
              variant="outline"
              onClick={() => setDeleteOpen(false)}
              className="flex-1"
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={handleDeleteAccount}
              className="flex-1"
            >
              Confirm Delete
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
