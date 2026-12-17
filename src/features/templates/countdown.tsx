"use client";

import { useEffect, useState } from "react";

export function Countdown({
  date,
  accent,
}: {
  date: string;
  accent?: string;
}) {
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const id = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(id);
  }, []);

  const target = new Date(`${date}T00:00:00+05:30`).getTime();
  const diff = Math.max(0, target - now);
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  const parts = [
    { label: "Days", value: days },
    { label: "Hours", value: hours },
    { label: "Min", value: minutes },
    { label: "Sec", value: seconds },
  ];

  return (
    <div className="flex justify-center gap-4 sm:gap-6">
      {parts.map((part) => (
        <div key={part.label} className="min-w-14">
          <p
            className="font-heading text-3xl sm:text-4xl"
            style={{ color: accent }}
          >
            {String(part.value).padStart(2, "0")}
          </p>
          <p className="mt-1 text-xs tracking-wide uppercase opacity-60">
            {part.label}
          </p>
        </div>
      ))}
    </div>
  );
}
