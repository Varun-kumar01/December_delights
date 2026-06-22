import { cn } from "@/lib/utils";

export function DDMonogramLogo({ className }: { className?: string }) {
  return (
    <span
      aria-label="December Delights"
      className={cn(
        "inline-flex size-12 items-center justify-center overflow-hidden rounded-lg bg-coffee-brown text-coffee-latte ring-1 ring-white/10",
        className
      )}
    >
      <svg
        viewBox="0 0 120 120"
        role="img"
        aria-hidden="true"
        className="size-10 drop-shadow-[0_2px_0_rgba(0,0,0,.22)]"
      >
        <path
          fill="currentColor"
          d="M33 24h25v72H33c-14.4 0-25-10.6-25-25V49c0-14.4 10.6-25 25-25Zm3 18c-5.9 0-9 3.1-9 9v18c0 5.9 3.1 9 9 9h4V42h-4Z"
        />
        <path
          fill="currentColor"
          d="M62 24h25c14.4 0 25 10.6 25 25v22c0 14.4-10.6 25-25 25H62V24Zm18 18v36h4c5.9 0 9-3.1 9-9V51c0-5.9-3.1-9-9-9h-4Z"
        />
        <path
          fill="#0b4d3d"
          d="M60 76c-10.5-7.7-18-14-18-23.1 0-6.6 4.9-11.6 11.2-11.6 3.5 0 6.7 1.7 8.8 4.5 2.1-2.8 5.3-4.5 8.8-4.5 6.3 0 11.2 5 11.2 11.6C82 62 74.5 68.3 60 76Z"
        />
        <path
          fill="none"
          stroke="#0b4d3d"
          strokeLinecap="round"
          strokeWidth="3"
          d="M42 62c-3.8-3.2-5.8-7.7-5.4-12.3"
        />
        <circle cx="40" cy="68" r="2.2" fill="#0b4d3d" />
      </svg>
    </span>
  );
}
