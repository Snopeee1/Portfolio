"use client";

import { useEffect, useState } from "react";

/* The current time in Iligan City, so clients know when to expect a reply. */
export function LocalTime({ prefix = "" }: { prefix?: string }) {
  const [time, setTime] = useState("");
  useEffect(() => {
    const f = new Intl.DateTimeFormat("en-US", { hour: "numeric", minute: "2-digit", timeZone: "Asia/Manila" });
    const set = () => setTime(f.format(new Date()));
    const first = window.setTimeout(set, 0);
    const id = window.setInterval(set, 15000);
    return () => { window.clearTimeout(first); window.clearInterval(id); };
  }, []);
  return <span className="local-time" suppressHydrationWarning>{prefix}{time || "GMT+8"}</span>;
}
