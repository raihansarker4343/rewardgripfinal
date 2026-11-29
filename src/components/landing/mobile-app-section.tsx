"use client";

import { Bell, Flame, Star, Wallet } from "lucide-react";
import { AppleStoreLogo, GooglePlayLogo, PhoneArt, QrArt } from "@/components/illustrations";
import { Reveal } from "@/components/ui/reveal";
import { Eyebrow } from "@/components/ui/section-heading";
import { useAppState } from "@/context/app-state-context";

const FEATURES = [
  { icon: Bell, title: "High-payout alerts", text: "Get notified when a $3+ survey matches you." },
  { icon: Flame, title: "Streak tracker", text: "Keep your 6-day welcome streak alive on the go." },
  { icon: Wallet, title: "One-tap cashout", text: "Redeem PayPal, Visa or gift cards in seconds." },
];

const STORES = [
  { store: "App Store", kicker: "Download on the", rating: "4.8", downloads: "200K+" },
  { store: "Google Play", kicker: "Get it on", rating: "4.7", downloads: "500K+" },
];

export function MobileAppSection() {
  const { pushToast } = useAppState();

  const handleStoreClick = (store: string) => {
    pushToast({
      title: `${store} preview`,
      description: "The rewardgrip.com companion experience also works right here in your browser.",
    });
  };

  return (
    <section className="mx-auto max-w-[1200px] px-4 py-20 sm:px-6">
      <Reveal>
        <div className="relative overflow-hidden rounded-[36px] border border-[#E6E4DD] bg-white pp-shadow-soft">
          <div
            aria-hidden="true"
            className="pp-dot-grid absolute inset-y-0 right-0 w-full [mask-image:linear-gradient(90deg,transparent_30%,#000)] lg:w-1/2"
          />
          <div className="relative grid items-center gap-10 p-8 sm:p-12 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <Eyebrow>Mobile companion</Eyebrow>
              <h2 className="mt-3 font-outfit text-3xl font-black tracking-tight text-[#111827] sm:text-[42px] sm:leading-[1.1]">
                Available on Android and iOS
              </h2>
              <p className="mt-4 max-w-lg text-base leading-relaxed text-[#4B5563]">
                Take quick surveys on the go, keep your streak alive and cash out from your pocket.
              </p>

              <ul className="mt-7 space-y-4">
                {FEATURES.map(({ icon: Icon, title, text }) => (
                  <li key={title} className="flex items-start gap-3.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EEF0FA] text-[#1E1B4B]">
                      <Icon className="h-[18px] w-[18px]" />
                    </span>
                    <span>
                      <span className="block font-outfit text-sm font-bold text-[#111827]">{title}</span>
                      <span className="block text-sm text-[#4B5563]">{text}</span>
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex flex-wrap items-end gap-4">
                {STORES.map((s) => (
                  <div key={s.store}>
                    <button
                      type="button"
                      onClick={() => handleStoreClick(s.store)}
                      className="flex cursor-pointer items-center gap-3 rounded-xl bg-[#111827] px-4 py-2.5 text-left text-white transition-all hover:-translate-y-0.5 hover:bg-[#1E1B4B] hover:shadow-lg"
                    >
                      {s.store === "App Store" ? (
                        <AppleStoreLogo className="h-7 w-7" />
                      ) : (
                        <GooglePlayLogo className="h-7 w-7" />
                      )}
                      <span>
                        <span className="block text-[10px] leading-none text-white/70">{s.kicker}</span>
                        <span className="block font-outfit text-base leading-tight font-bold">{s.store}</span>
                      </span>
                    </button>
                    <p className="mt-1.5 flex items-center gap-1 text-xs text-[#4B5563]">
                      <Star className="h-3.5 w-3.5 fill-[#C5A059] text-[#C5A059]" />
                      <span className="font-semibold text-[#111827]">{s.rating}</span> · {s.downloads} downloads
                    </p>
                  </div>
                ))}

                <div className="hidden items-center gap-3 rounded-2xl border border-[#E5E7EB] bg-white p-2.5 pr-4 sm:flex">
                  <QrArt className="h-14 w-14 rounded-md" />
                  <p className="text-xs leading-snug text-[#4B5563]">
                    <span className="block font-semibold text-[#111827]">Scan to download</span>
                    iOS and Android
                  </p>
                </div>
              </div>
            </div>

            <div className="relative flex justify-center lg:col-span-6">
              <div
                aria-hidden="true"
                className="absolute top-1/2 left-1/2 h-[360px] w-[360px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#EEF0FA]"
              />
              <div
                aria-hidden="true"
                className="absolute top-1/2 left-1/2 h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed border-[#C5A059]/40"
              />
              <PhoneArt
                className="animate-pp-float-slow relative w-[230px] sm:w-[250px]"
                title="rewardgrip.com mobile app showing balance and surveys"
              />
              <div className="animate-pp-float absolute top-14 left-0 hidden items-center gap-2.5 rounded-2xl border border-[#E5E7EB] bg-white px-3.5 py-2.5 pp-shadow-lift sm:flex lg:-left-2">
                <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#FBF6EC] text-[#9A7633]">
                  <Bell className="h-4 w-4" />
                </span>
                <span>
                  <span className="block font-outfit text-xs font-bold text-[#111827]">New match · $4.15</span>
                  <span className="block text-[11px] text-[#4B5563]">Travel study · 14 min</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
