"use client";

import type { LinkItem } from "@/data/profile";
import LinkIcon from "./LinkIcon";

function trackClick(id: string) {
  const body = JSON.stringify({ id });
  if (navigator.sendBeacon) {
    navigator.sendBeacon("/api/click", new Blob([body], { type: "application/json" }));
  } else {
    fetch("/api/click", { method: "POST", body, keepalive: true, headers: { "Content-Type": "application/json" } });
  }
}

export default function LinkCard({ link }: { link: LinkItem }) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackClick(link.id)}
      className="flex min-h-16 w-full items-center gap-3 rounded-2xl border border-stone-300 bg-white px-5 py-4 font-semibold shadow-sm transition hover:-translate-y-0.5 hover:shadow-md active:translate-y-0 dark:border-stone-700 dark:bg-stone-900"
    >
      <span className="text-stone-500 dark:text-stone-400">
        <LinkIcon icon={link.icon} />
      </span>
      <span className="flex-1 text-center">{link.title}</span>
      <span className="w-5" aria-hidden />
    </a>
  );
}
