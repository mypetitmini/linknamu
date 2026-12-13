"use client";

import { useEffect, useState } from "react";
import LinkCard from "@/components/LinkCard";
import { links } from "@/lib/links";

type Counts = Record<string, number>;

export default function LinkList() {
  // 데이터를 받기 전에는 비어 있고, 카드에는 0회로 표시됩니다.
  const [counts, setCounts] = useState<Counts>({});

  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/clicks", { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(res.status)))
      .then((data: Counts) => {
        // 응답 도착 전에 이미 눌러서 올라간 값이 덮어써지지 않도록 큰 값을 유지합니다.
        setCounts((prev) => {
          const next: Counts = { ...data };
          for (const [id, n] of Object.entries(prev)) {
            next[id] = Math.max(n, data[id] ?? 0);
          }
          return next;
        });
      })
      .catch(() => {
        // 조회 실패 시 0회 그대로 둡니다.
      });
    return () => controller.abort();
  }, []);

  function handleClick(id: string) {
    setCounts((prev) => ({ ...prev, [id]: (prev[id] ?? 0) + 1 }));
    // 새 탭이 열려도 요청이 끊기지 않도록 keepalive 사용
    fetch("/api/clicks", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id }),
      keepalive: true,
    }).catch(() => {});
  }

  return (
    <ul className="mt-12 flex flex-col gap-5">
      {links.map((link) => (
        <li key={link.id}>
          <LinkCard
            title={link.title}
            href={link.href}
            count={counts[link.id] ?? 0}
            onClick={() => handleClick(link.id)}
          />
        </li>
      ))}
    </ul>
  );
}
