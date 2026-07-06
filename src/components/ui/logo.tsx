import { cn } from "@/lib/cn";

export function Logo({
  className,
  withText = true,
}: {
  className?: string;
  withText?: boolean;
}) {
  return (
    <span className={cn("inline-flex items-center gap-2", className)}>
      <svg
        width="28"
        height="28"
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect width="28" height="28" rx="8" fill="url(#lp-grad)" />
        <path
          d="M14 6.5c3.2 1.3 5 4 5 7.6 0 1.2-.3 2.3-.8 3.3l-1.9-1.1a5.9 5.9 0 0 0-2.3-7.5 5.9 5.9 0 0 0-2.3 7.5l-1.9 1.1A7.6 7.6 0 0 1 9 14.1c0-3.6 1.8-6.3 5-7.6Z"
          fill="white"
        />
        <circle cx="14" cy="13" r="1.6" fill="#4f46e5" />
        <path d="M12 19.5h4l-2 2.5-2-2.5Z" fill="white" />
        <defs>
          <linearGradient
            id="lp-grad"
            x1="0"
            y1="0"
            x2="28"
            y2="28"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#6366f1" />
            <stop offset="1" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
      </svg>
      {withText && (
        <span className="text-lg font-semibold tracking-tight text-slate-900">
          Launchpad
        </span>
      )}
    </span>
  );
}
