"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  KeyRound,
  Lock,
  Mail,
  ShieldCheck,
  Sparkles,
  Star,
  Tag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useAppState } from "@/context/app-state-context";

type AuthStep = "email" | "register" | "password" | "success";

function GoogleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
        fill="#4285F4"
      />
      <path
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
        fill="#34A853"
      />
      <path
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
        fill="#FBBC05"
      />
      <path
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
        fill="#EA4335"
      />
    </svg>
  );
}

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0 fill-[#111827]" aria-hidden="true">
      <path d="M17.05 20.28c-.98.95-2.05.8-3.08.35-1.09-.46-2.09-.48-3.24 0-1.44.62-2.2.44-3.06-.35C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09zM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25z" />
    </svg>
  );
}

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 shrink-0" aria-hidden="true">
      <path
        d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"
        fill="#1877F2"
      />
    </svg>
  );
}

export function AuthCard() {
  const router = useRouter();
  const {
    platformSettings,
    signInWithPassword,
    signUpWithPassword,
    signInWithOAuth,
    signInDemo,
    pushToast,
  } = useAppState();

  const [step, setStep] = useState<AuthStep>("email");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [inviteOpen, setInviteOpen] = useState(false);
  const [inviteCode, setInviteCode] = useState("");
  const [inviteStatus, setInviteStatus] = useState<"idle" | "valid" | "invalid">(
    "idle"
  );
  const [acceptTerms, setAcceptTerms] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [forgotOpen, setForgotOpen] = useState(false);
  const [resetEmail, setResetEmail] = useState("");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const refParam = (params.get("ref") || params.get("invite") || "")
      .trim()
      .toUpperCase();
    if (refParam.length < 4) return;
    const frameId = window.requestAnimationFrame(() => {
      setInviteOpen(true);
      setInviteCode(refParam);
      setInviteStatus("valid");
    });
    return () => window.cancelAnimationFrame(frameId);
  }, []);

  function handleEmailContinue(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    if (!email.trim() || !email.includes("@")) {
      setErrorMsg("Please enter a valid email address.");
      return;
    }
    if (email.toLowerCase().includes("demo") || email.toLowerCase().includes("existing")) {
      setStep("password");
    } else {
      setStep("register");
    }
  }

  function handleValidateInvite(code: string) {
    setInviteCode(code);
    const trimmed = code.trim().toUpperCase();
    if (!trimmed) {
      setInviteStatus("idle");
      return;
    }
    if (trimmed.length >= 4) {
      setInviteStatus("valid");
    } else {
      setInviteStatus("invalid");
    }
  }

  async function handleRegisterSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    if (!acceptTerms) {
      setErrorMsg("Please accept the Terms & Privacy Policy to continue.");
      return;
    }
    if (password.length < 6) {
      setErrorMsg("Password must be at least 6 characters.");
      return;
    }
    setSubmitting(true);
    const { error } = await signUpWithPassword(
      email.trim(),
      password,
      inviteStatus === "valid" ? inviteCode.trim() : undefined
    );
    setSubmitting(false);
    if (error) {
      setErrorMsg(error);
      return;
    }
    setStep("success");
    setTimeout(() => router.push("/dashboard"), 650);
  }

  async function handleLoginSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    if (!password) {
      setErrorMsg("Please enter your password.");
      return;
    }
    setSubmitting(true);
    const { error } = await signInWithPassword(email.trim(), password);
    setSubmitting(false);
    if (error) {
      setErrorMsg(error);
      return;
    }
    setStep("success");
    setTimeout(() => router.push("/dashboard"), 500);
  }

  async function handleOAuth(provider: "google" | "apple" | "facebook") {
    setErrorMsg(null);
    const { error } = await signInWithOAuth(provider);
    if (error) {
      setErrorMsg(error);
      return;
    }
    router.push("/dashboard");
  }

  function handleDemoLaunch() {
    if (!platformSettings.demo_dashboard_enabled) return;
    const launched = signInDemo(
      email.trim() || "member@rewardgrip.com",
      inviteStatus === "valid" ? inviteCode.trim() : undefined
    );
    if (launched) {
      router.push("/dashboard");
    }
  }

  function handleResetRequest(e: React.FormEvent) {
    e.preventDefault();
    pushToast({
      title: "Recovery link sent",
      description: `If an account exists for ${resetEmail || email}, check your inbox.`,
      variant: "success",
    });
    setForgotOpen(false);
  }

  return (
    <>
      <div
        id="auth-card"
        className="w-full max-w-[420px] scroll-mt-28 rounded-[28px] border border-[#E5E7EB] bg-white p-7 shadow-[0_1px_3px_rgba(17,24,39,0.03),0_24px_60px_-15px_rgba(17,24,39,0.08)] sm:p-8"
      >
        {step === "email" && (
          <form onSubmit={handleEmailContinue} className="space-y-4">
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#C5A059]">
                Member Access
              </p>
              <h2 className="mt-1.5 font-outfit text-2xl font-extrabold tracking-tight text-[#111827]">
                Log in or Sign Up
              </h2>
              <p className="mt-1 text-sm text-[#4B5563]">
                Start earning real cash &amp; rewards in 30 seconds.
              </p>
            </div>

            <div className="space-y-2 pt-1">
              <div className="relative">
                <Mail className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
                <Input
                  id="auth-email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="border-[#E5E7EB] bg-white pl-10 focus-visible:border-[#1E1B4B] focus-visible:ring-[#1E1B4B]/15"
                  required
                />
              </div>
              {errorMsg && (
                <p className="text-xs font-medium text-red-600">{errorMsg}</p>
              )}
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full bg-[#1E1B4B] font-outfit text-base font-bold text-white shadow-[0_8px_20px_-6px_rgba(30,27,75,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#282463] hover:shadow-[0_14px_28px_-8px_rgba(30,27,75,0.48)]"
            >
              Continue
            </Button>

            <div>
              <button
                type="button"
                onClick={() => setInviteOpen((v) => !v)}
                className="flex w-full cursor-pointer items-center justify-center gap-1.5 text-xs font-semibold text-[#4B5563] transition-colors hover:text-[#1E1B4B]"
              >
                <Tag className="h-3.5 w-3.5 text-[#C5A059]" />
                {inviteOpen ? "Hide Invite Code" : "Have an Invite Code?"}
              </button>

              {inviteOpen && (
                <div className="mt-2.5 space-y-2">
                  <Input
                    id="auth-invite-code"
                    name="inviteCode"
                    placeholder="e.g. PEARL10"
                    value={inviteCode}
                    onChange={(e) => handleValidateInvite(e.target.value)}
                    className="border-[#E5E7EB]"
                  />
                  {inviteStatus === "valid" && (
                    <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-800">
                      Invite applied: +10% bonus on your first 10 surveys!
                    </div>
                  )}
                  {inviteStatus === "invalid" && (
                    <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-medium text-red-700">
                      Invite codes must be at least 4 characters.
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="relative py-1">
              <div className="absolute inset-0 flex items-center">
                <span className="w-full border-t border-[#E5E7EB]" />
              </div>
              <div className="relative flex justify-center text-xs uppercase">
                <span className="bg-white px-3 font-medium text-[#6B7280]">
                  Or continue with
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              <button
                type="button"
                onClick={() => handleOAuth("google")}
                className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-2.5 text-xs font-semibold text-[#111827] shadow-[0_1px_2px_rgba(17,24,39,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C5A059]/70 hover:bg-[#FAFAFA] hover:shadow-[0_6px_16px_-6px_rgba(17,24,39,0.08)] sm:text-sm"
              >
                <GoogleIcon />
                <span>Google</span>
              </button>
              <button
                type="button"
                onClick={() => handleOAuth("apple")}
                className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-2.5 text-xs font-semibold text-[#111827] shadow-[0_1px_2px_rgba(17,24,39,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C5A059]/70 hover:bg-[#FAFAFA] hover:shadow-[0_6px_16px_-6px_rgba(17,24,39,0.08)] sm:text-sm"
              >
                <AppleIcon />
                <span>Apple</span>
              </button>
              <button
                type="button"
                onClick={() => handleOAuth("facebook")}
                className="flex h-11 cursor-pointer items-center justify-center gap-2 rounded-xl border border-[#E5E7EB] bg-white px-2.5 text-xs font-semibold text-[#111827] shadow-[0_1px_2px_rgba(17,24,39,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C5A059]/70 hover:bg-[#FAFAFA] hover:shadow-[0_6px_16px_-6px_rgba(17,24,39,0.08)] sm:text-sm"
              >
                <FacebookIcon />
                <span>Facebook</span>
              </button>
            </div>

            {platformSettings.demo_dashboard_enabled && (
              <Button
                type="button"
                variant="subtle"
                onClick={handleDemoLaunch}
                className="w-full border border-[#C5A059]/50 bg-[#FBF6EC] font-semibold text-[#1E1B4B] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#C5A059] hover:bg-[#F5EBD6]"
              >
                <Sparkles className="h-4 w-4 text-[#C5A059]" />
                Instant Demo Dashboard
              </Button>
            )}
          </form>
        )}

        {step === "register" && (
          <form onSubmit={handleRegisterSubmit} className="space-y-4">
            <button
              type="button"
              onClick={() => {
                setErrorMsg(null);
                setStep("email");
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#4B5563] hover:text-[#111827]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Change email
            </button>

            <div>
              <h2 className="font-outfit text-2xl font-extrabold tracking-tight text-[#111827]">
                Create Your Account
              </h2>
              <p className="mt-1 text-sm text-[#4B5563]">
                Signing up as <span className="font-semibold text-[#111827]">{email}</span>
              </p>
            </div>

            <div className="relative">
              <Lock className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
              <Input
                id="register-password"
                name="password"
                type="password"
                autoComplete="new-password"
                placeholder="Create password (6+ chars)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border-[#E5E7EB] pl-10"
                required
              />
            </div>

            <label className="flex cursor-pointer items-start gap-2.5 text-xs text-[#4B5563]">
              <input
                type="checkbox"
                checked={acceptTerms}
                onChange={(e) => setAcceptTerms(e.target.checked)}
                className="mt-0.5 h-4 w-4 accent-[#1E1B4B]"
              />
              <span>
                I agree to the RewardGrip{" "}
                <a
                  href="/terms"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#1E1B4B] underline underline-offset-2 hover:text-[#9A7633]"
                >
                  Terms of Service
                </a>{" "}
                and{" "}
                <a
                  href="/privacy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#1E1B4B] underline underline-offset-2 hover:text-[#9A7633]"
                >
                  Privacy Policy
                </a>
                .
              </span>
            </label>

            {errorMsg && (
              <p className="text-xs font-medium text-red-600">{errorMsg}</p>
            )}

            <Button
              type="submit"
              size="lg"
              disabled={submitting}
              className="w-full bg-[#1E1B4B] font-outfit font-bold text-white shadow-[0_8px_20px_-6px_rgba(30,27,75,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#282463] hover:shadow-[0_14px_28px_-8px_rgba(30,27,75,0.48)]"
            >
              {submitting ? "Creating Account..." : "Sign Up & Start Earning"}
            </Button>

            <p className="text-center text-xs text-[#4B5563]">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => {
                  setErrorMsg(null);
                  setStep("password");
                }}
                className="cursor-pointer font-semibold text-[#1E1B4B] underline"
              >
                Log in instead
              </button>
            </p>
          </form>
        )}

        {step === "password" && (
          <form onSubmit={handleLoginSubmit} className="space-y-4">
            <button
              type="button"
              onClick={() => {
                setErrorMsg(null);
                setStep("email");
              }}
              className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[#4B5563] hover:text-[#111827]"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> Change email
            </button>

            <div>
              <h2 className="font-outfit text-2xl font-extrabold tracking-tight text-[#111827]">
                Welcome Back
              </h2>
              <p className="mt-1 text-sm text-[#4B5563]">
                Account found for{" "}
                <span className="font-semibold text-[#111827]">{email}</span>
              </p>
            </div>

            <div className="relative">
              <KeyRound className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#6B7280]" />
              <Input
                id="login-password"
                name="password"
                type="password"
                autoComplete="current-password"
                placeholder="Your Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="border-[#E5E7EB] pl-10"
                required
              />
            </div>

            {errorMsg && (
              <p className="text-xs font-medium text-red-600">{errorMsg}</p>
            )}

            <Button
              type="submit"
              size="lg"
              disabled={submitting}
              className="w-full bg-[#1E1B4B] font-outfit font-bold text-white shadow-[0_8px_20px_-6px_rgba(30,27,75,0.38)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#282463] hover:shadow-[0_14px_28px_-8px_rgba(30,27,75,0.48)]"
            >
              {submitting ? "Signing in..." : "Continue"}
            </Button>

            <div className="flex items-center justify-between text-xs">
              <button
                type="button"
                onClick={() => setStep("register")}
                className="cursor-pointer font-semibold text-[#4B5563] hover:text-[#111827]"
              >
                Sign up instead
              </button>
              <button
                type="button"
                onClick={() => {
                  setResetEmail(email);
                  setForgotOpen(true);
                }}
                className="cursor-pointer font-semibold text-[#1E1B4B] hover:underline"
              >
                Forgot password?
              </button>
            </div>
          </form>
        )}

        {step === "success" && (
          <div className="flex flex-col items-center py-8 text-center">
            <CheckCircle2 className="h-12 w-12 text-[#C5A059]" />
            <h3 className="mt-3 font-outfit text-xl font-bold text-[#111827]">
              You&apos;re In!
            </h3>
            <p className="mt-1 text-sm text-[#4B5563]">
              Opening your rewardgrip.com dashboard...
            </p>
          </div>
        )}

        {/* Polished Embedded Trust Summary */}
        <div className="mt-6 flex items-center justify-between gap-2 rounded-2xl border border-[#E5E7EB] bg-gradient-to-r from-[#F9FAFB] via-white to-[#FBF6EC]/50 px-4 py-3 shadow-[inset_0_1px_0_rgba(255,255,255,0.9)]">
          <div className="flex shrink-0 items-center gap-0.5">
            {Array.from({ length: 5 }).map((_, i) => (
              <Star
                key={i}
                className="h-4 w-4 fill-[#C5A059] text-[#C5A059]"
              />
            ))}
          </div>
          <div className="flex items-center gap-1.5 whitespace-nowrap text-right text-xs">
            <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
            <span>
              <span className="font-tabular font-bold text-[#111827]">4.8 / 5</span>{" "}
              <span className="font-medium text-[#4B5563]">Verified Member Rating</span>
            </span>
          </div>
        </div>
      </div>

      <Dialog open={forgotOpen} onOpenChange={setForgotOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Reset Your Password</DialogTitle>
            <DialogDescription>
              Enter your email address and we will send a password recovery link.
            </DialogDescription>
          </DialogHeader>
          <form onSubmit={handleResetRequest} className="space-y-4">
            <Input
              type="email"
              placeholder="you@example.com"
              value={resetEmail}
              onChange={(e) => setResetEmail(e.target.value)}
              required
            />
            <Button type="submit" className="w-full">
              Send Recovery Link
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
