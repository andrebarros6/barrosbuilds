"use client";

import { useSyncExternalStore } from "react";

/** Today's date as a stable string, so React sees the same snapshot until the day changes. */
function todayKey() {
  const d = new Date();
  return `${d.getFullYear()}-${d.getMonth()}-${d.getDate()}`;
}

const subscribe = () => () => {};

/**
 * The header's live fields: today's date and a consignment number built from
 * it (BB-YYYY-DDD, day of the year). Rendered on the client so a static page
 * still shows the visitor's own date.
 */
export default function LiveConsignment() {
  const key = useSyncExternalStore(subscribe, todayKey, () => null);
  if (!key) return <span className="wb-live" aria-hidden="true">&nbsp;</span>;

  const [y, m, d] = key.split("-").map(Number);
  const now = new Date(y, m, d);
  const day = Math.round((Date.UTC(y, m, d) - Date.UTC(y, 0, 0)) / 86_400_000);
  const number = `BB-${y}-${String(day).padStart(3, "0")}`;
  const date = now.toLocaleDateString("en-GB", { day: "2-digit", month: "short", year: "numeric" });

  return (
    <span className="wb-live">
      Nº {number} · {date}
    </span>
  );
}
