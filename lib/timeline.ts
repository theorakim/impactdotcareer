import type { TimelineEvent } from "@/types";
import timelineData from "@/content/timeline.json";

/**
 * 타임라인 이벤트 목록을 반환합니다.
 * content/timeline.json에서 데이터를 읽어옵니다.
 * 각 이벤트의 status를 오늘 날짜 기준으로 계산합니다.
 */
export function getTimelineEvents(): TimelineEvent[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const events = (timelineData.events as TimelineEvent[]).sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );

  // 오늘 또는 가장 가까운 미래 이벤트 찾기
  let activeIndex = -1;
  for (let i = 0; i < events.length; i++) {
    const eventDate = new Date(events[i].date);
    eventDate.setHours(0, 0, 0, 0);
    if (eventDate.getTime() >= today.getTime()) {
      activeIndex = i;
      break;
    }
  }

  // 모든 이벤트가 과거면 마지막이 active
  if (activeIndex === -1) {
    activeIndex = events.length - 1;
  }

  return events.map((event, index) => ({
    ...event,
    status:
      index < activeIndex
        ? "past"
        : index === activeIndex
          ? "active"
          : "upcoming",
  }));
}

/**
 * active 이벤트의 id를 반환합니다 (자동 스크롤용).
 */
export function getActiveEventId(): string | null {
  const events = getTimelineEvents();
  const active = events.find((e) => e.status === "active");
  return active?.id ?? null;
}
