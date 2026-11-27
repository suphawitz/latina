"use client";

import { useEffect, useState } from "react";

/** Berlin live clock — HH:MM:SS (en-GB), 1s tick, placeholder before mount. */
export function LiveClock({ timeZone }: { timeZone: string }) {
  const [time, setTime] = useState("–:–:–");

  useEffect(() => {
    const format = () => {
      try {
        return new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
          timeZone,
        }).format(new Date());
      } catch {
        return new Intl.DateTimeFormat("en-GB", {
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }).format(new Date());
      }
    };
    setTime(format());
    const id = window.setInterval(() => setTime(format()), 1000);
    return () => window.clearInterval(id);
  }, [timeZone]);

  return (
    <time
      suppressHydrationWarning
      dateTime={time === "–:–:–" ? undefined : time}
      data-testid="live-clock"
    >
      {time}
    </time>
  );
}
