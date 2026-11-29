import { Banknote, Gift, Timer, Users } from "lucide-react";
import { Reveal } from "@/components/ui/reveal";

const STATS = [
  { icon: Users, value: "120k+", label: "Active members" },
  { icon: Banknote, value: "$4.2M", label: "Paid out to date" },
  { icon: Timer, value: "< 30 min", label: "Average payout time" },
  { icon: Gift, value: "155+", label: "Reward options" },
];

export function StatsBand() {
  return (
    <section aria-label="rewardgrip.com in numbers" className="mx-auto max-w-[1200px] px-4 sm:px-6">
      <Reveal>
        <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-[#E6E4DD] bg-[#E6E4DD] pp-shadow-soft lg:grid-cols-4">
          {STATS.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex items-center gap-4 bg-white p-5 sm:p-6">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#FBF6EC] text-[#9A7633] ring-1 ring-[#C5A059]/25">
                <Icon className="h-5 w-5" />
              </span>
              <div>
                <p className="font-outfit font-tabular text-xl font-black text-[#111827] sm:text-2xl">{value}</p>
                <p className="text-xs font-medium text-[#4B5563] sm:text-sm">{label}</p>
              </div>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
