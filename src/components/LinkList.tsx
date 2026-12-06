"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import type { LinkItem } from "@/data/profile";

type ClickCount = { id: string; clicks: number };

export default function LinkList({ links }: { links: LinkItem[] }) {
  // 데이터를 받기 전에는 모두 0회로 표시합니다.
  const [counts, setCounts] = useState<Record<string, number>>({});

  // 페이지가 열릴 때 모든 링크의 클릭 수를 한 번에 가져옵니다.
  useEffect(() => {
    const controller = new AbortController();

    fetch("/api/clicks", { cache: "no-store", signal: controller.signal })
      .then((res) => (res.ok ? (res.json() as Promise<ClickCount[]>) : null))
      .then((data) => {
        if (!data) return;
        // 응답 전에 일어난 클릭(낙관적 +1)이 사라지지 않도록 큰 값을 유지합니다.
        setCounts((prev) => {
          const next = { ...prev };
          for (const { id, clicks } of data) next[id] = Math.max(clicks, prev[id] ?? 0);
          return next;
        });
      })
      .catch(() => {});

    return () => controller.abort();
  }, []);

  const handleClick = (id: string) => {
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
  };

  return (
    <ul className="mt-12 flex flex-col gap-6">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard link={link} clicks={counts[link.id] ?? 0} onClick={handleClick} />
        </li>
      ))}
    </ul>
  );
}
