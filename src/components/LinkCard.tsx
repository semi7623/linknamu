"use client";

import type { LinkItem } from "@/data/profile";

function recordClick(linkId: string) {
  const body = JSON.stringify({ linkId });
  // 새 탭으로 이동해도 요청이 끊기지 않도록 sendBeacon을 우선 사용합니다.
  if (navigator.sendBeacon?.("/api/clicks", new Blob([body], { type: "application/json" }))) {
    return;
  }
  fetch("/api/clicks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => {});
}

type LinkCardProps = {
  link: LinkItem;
  clicks: number;
  onClick?: (linkId: string) => void;
};

export default function LinkCard({ link, clicks, onClick }: LinkCardProps) {
  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        recordClick(link.id);
        onClick?.(link.id);
      }}
      className="relative block w-full rounded-xl border-2 border-foreground/80 px-14 py-3.5 text-center font-medium transition hover:-translate-y-0.5 hover:bg-foreground hover:text-background active:translate-y-0"
    >
      {link.title}
      <span
        aria-label={`클릭 ${clicks}회`}
        className="absolute top-1/2 right-4 -translate-y-1/2 text-xs font-normal tabular-nums opacity-60"
      >
        {clicks.toLocaleString("ko-KR")}회
      </span>
    </a>
  );
}
