import {
  Clapperboard,
  Cpu,
  HeartPulse,
  Landmark,
  Leaf,
  Package,
  Plane,
  ShoppingBag,
  Smartphone,
  Sparkles,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

const CATEGORY_ICONS: Record<string, LucideIcon> = {
  "Retail & Fashion": ShoppingBag,
  Finance: Landmark,
  Media: Clapperboard,
  Technology: Cpu,
  Sustainability: Leaf,
  "Consumer Goods": Package,
  Travel: Plane,
  Hardware: Smartphone,
  Health: HeartPulse,
};

export function CategoryIcon({
  category,
  className,
}: {
  category: string;
  className?: string;
}) {
  const Icon = CATEGORY_ICONS[category] ?? Sparkles;
  return (
    <span
      className={cn(
        "flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EEF0FA] text-[#1E1B4B]",
        className
      )}
    >
      <Icon className="h-[18px] w-[18px]" />
    </span>
  );
}
