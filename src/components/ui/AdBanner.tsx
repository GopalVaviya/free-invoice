interface AdBannerProps {
  slot: "left" | "right" | "header" | "footer";
  className?: string;
}

export function AdBanner({ slot, className = "" }: AdBannerProps) {
  return (
    <div
      className={`ad-banner ad-banner-${slot} ${className}`}
      data-ad-slot={slot}
    >
      <div className="flex items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/80 p-4">
        <div className="text-center">
          <div className="text-xs font-medium uppercase tracking-wider text-slate-400">
            Advertisement
          </div>
          <div className="mt-1 text-[10px] text-slate-300">
            Ad Space — {slot}
          </div>
        </div>
      </div>
    </div>
  );
}
