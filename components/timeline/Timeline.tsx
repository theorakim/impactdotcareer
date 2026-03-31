"use client";

import { useEffect, useMemo, useRef } from "react";
import type { TimelineEvent } from "@/types";
import { computeTimelineStatus } from "@/lib/timeline";
import TimelineItem from "./TimelineItem";

interface TimelineProps {
  events: TimelineEvent[];
}

export default function Timeline({ events }: TimelineProps) {
  const containerRef = useRef<HTMLUListElement>(null);

  // 클라이언트 현재 시간 기준으로 status 계산
  const eventsWithStatus = useMemo(() => computeTimelineStatus(events), [events]);
  const activeEventId = useMemo(
    () => eventsWithStatus.find((e) => e.status === "active")?.id ?? null,
    [eventsWithStatus]
  );

  useEffect(() => {
    if (!activeEventId || !containerRef.current) return;

    const target = containerRef.current.querySelector(
      `[data-event-id="${activeEventId}"]`
    );
    if (target) {
      setTimeout(() => {
        target.scrollIntoView({ behavior: "smooth", block: "center" });
      }, 100);
    }
  }, [activeEventId]);

  if (events.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-16 text-center">
        <svg
          width="48"
          height="48"
          viewBox="0 0 24 24"
          fill="none"
          stroke="#D1D5DB"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
        <p className="mt-4 text-sm text-[#9CA3AF]">
          아직 등록된 이벤트가 없습니다.
        </p>
      </div>
    );
  }

  return (
    <ul
      ref={containerRef}
      className="relative ml-1.5 space-y-6 border-l-2 border-[#E5E7EB]"
    >
      {eventsWithStatus.map((event) => (
        <TimelineItem key={event.id} event={event} />
      ))}
    </ul>
  );
}
