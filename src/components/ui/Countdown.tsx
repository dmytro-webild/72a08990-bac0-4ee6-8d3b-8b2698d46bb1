import { useCountdown } from "@/utils/useCountdown";

export function WaitlistCountdown() {
  const { days, hours, minutes, seconds, isPassed } = useCountdown();

  if (isPassed) {
    return (
      <div className="mb-6 rounded-2xl bg-accent/15 border border-accent/40 p-4 text-center">
        <span className="font-bold text-base sm:text-lg text-foreground">Doors are open. Come get wrapped.</span>
      </div>
    );
  }

  return (
    <div className="mb-4 sm:mb-6 flex flex-col gap-2">
      <p className="text-xs font-semibold tracking-wider uppercase text-muted-foreground text-left">Launch Countdown</p>
      <div className="grid grid-cols-4 gap-2 sm:gap-3 w-full">
        <div className="flex flex-col items-center justify-center p-2.5 sm:p-3 rounded-xl bg-secondary border border-border/40 shadow-sm">
          <span className="text-xl sm:text-2xl font-bold font-mono text-foreground">{String(days).padStart(2, "0")}</span>
          <span className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider">Days</span>
        </div>
        <div className="flex flex-col items-center justify-center p-2.5 sm:p-3 rounded-xl bg-secondary border border-border/40 shadow-sm">
          <span className="text-xl sm:text-2xl font-bold font-mono text-foreground">{String(hours).padStart(2, "0")}</span>
          <span className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider">Hours</span>
        </div>
        <div className="flex flex-col items-center justify-center p-2.5 sm:p-3 rounded-xl bg-secondary border border-border/40 shadow-sm">
          <span className="text-xl sm:text-2xl font-bold font-mono text-foreground">{String(minutes).padStart(2, "0")}</span>
          <span className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider">Min</span>
        </div>
        <div className="flex flex-col items-center justify-center p-2.5 sm:p-3 rounded-xl bg-secondary border border-border/40 shadow-sm">
          <span className="text-xl sm:text-2xl font-bold font-mono text-foreground">{String(seconds).padStart(2, "0")}</span>
          <span className="text-[10px] sm:text-xs text-muted-foreground uppercase tracking-wider">Sec</span>
        </div>
      </div>
    </div>
  );
}

export function CompactCountdown() {
  const { days, hours, minutes, seconds, isPassed } = useCountdown();

  if (isPassed) {
    return (
      <p className="text-xs font-semibold text-accent">
        Doors are open. Come get wrapped.
      </p>
    );
  }

  return (
    <p className="text-xs font-medium text-muted-foreground flex items-center gap-1.5">
      <span className="inline-block size-1.5 rounded-full bg-accent animate-pulse" />
      <span>Doors open in <strong className="text-foreground font-semibold">{days}d {hours}h {minutes}m {seconds}s</strong></span>
    </p>
  );
}
