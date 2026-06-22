import { Leaf, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";

type LogoSize = "sm" | "md" | "lg";

const sizeClasses: Record<LogoSize, { wrap: string; text: string; leaf: string; sparkle: string }> = {
  sm: {
    wrap: "w-[9.5rem]",
    text: "text-[1.35rem] leading-[0.82]",
    leaf: "right-1 top-0 size-4",
    sparkle: "-left-2 bottom-2 size-3",
  },
  md: {
    wrap: "w-[13rem]",
    text: "text-[2rem] leading-[0.82]",
    leaf: "right-1 top-0 size-5",
    sparkle: "-left-3 bottom-3 size-4",
  },
  lg: {
    wrap: "w-[min(30rem,92vw)]",
    text: "text-[clamp(3.8rem,12vw,7rem)] leading-[0.78]",
    leaf: "right-[12%] top-[-.15rem] size-10 md:size-12",
    sparkle: "left-[-.6rem] bottom-[18%] size-6",
  },
};

export function DecemberDelightsLogo({
  size = "md",
  className,
  compact = false,
}: {
  size?: LogoSize;
  className?: string;
  compact?: boolean;
}) {
  const styles = sizeClasses[size];

  return (
    <div
      aria-label="December Delights"
      className={cn("relative inline-block select-none text-coffee-latte", styles.wrap, className)}
    >
      <div
        className={cn(
          "font-black uppercase tracking-[-0.035em] text-coffee-latte drop-shadow-[0_2px_0_rgba(27,48,34,.32)]",
          styles.text
        )}
      >
        <span className="block">December</span>
        {!compact ? <span className="my-[0.035em] block h-[0.08em] w-[72%] bg-coffee-latte" /> : null}
        <span className="block">Delights</span>
      </div>
      <Leaf className={cn("absolute rotate-[-24deg] fill-coffee-latte stroke-coffee-latte", styles.leaf)} />
      <Sparkles className={cn("absolute text-coffee-cream drop-shadow-[0_0_8px_rgba(255,255,255,.8)]", styles.sparkle)} />
      <Sparkles className="absolute right-[3%] top-[18%] size-4 text-coffee-cream drop-shadow-[0_0_8px_rgba(255,255,255,.9)]" />
    </div>
  );
}
