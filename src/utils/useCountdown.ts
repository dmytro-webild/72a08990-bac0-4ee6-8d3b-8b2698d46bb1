import { useState, useEffect } from "react";

export type CountdownState = {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPassed: boolean;
};

export function useCountdown(targetIso: string = "2026-12-29T00:00:00-06:00"): CountdownState {
  const [timeLeft, setTimeLeft] = useState<CountdownState>(() => calculateTimeLeft(targetIso));

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(targetIso));
    }, 1000);
    return () => clearInterval(timer);
  }, [targetIso]);

  return timeLeft;
}

function calculateTimeLeft(targetIso: string): CountdownState {
  const target = new Date(targetIso).getTime();
  const now = new Date().getTime();
  const diff = target - now;

  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPassed: true };
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds, isPassed: false };
}
