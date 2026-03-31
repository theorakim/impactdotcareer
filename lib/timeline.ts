import type { TimelineEvent } from "@/types";
import timelineData from "@/content/timeline.json";

/**
 * 타임라인 이벤트를 날짜순 정렬하여 반환합니다 (status 미포함).
 * status는 클라이언트에서 현재 시간 기준으로 동적 계산합니다.
 */
export function getTimelineEvents(): TimelineEvent[] {
  return (timelineData.events as TimelineEvent[]).sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime()
  );
}

/**
 * 이벤트 목록에 현재 날짜 기준으로 status를 계산하여 붙입니다.
 */
export function computeTimelineStatus(events: TimelineEvent[]): TimelineEvent[] {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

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
