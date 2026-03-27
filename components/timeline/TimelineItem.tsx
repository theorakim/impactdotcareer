import type { TimelineEvent } from "@/types";
import TimelineCard from "./TimelineCard";

interface TimelineItemProps {
  event: TimelineEvent;
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  const month = date.getMonth() + 1;
  const day = date.getDate();
  const weekdays = ["일", "월", "화", "수", "목", "금", "토"];
  const weekday = weekdays[date.getDay()];
  return `${month}/${day} (${weekday})`;
}

export default function TimelineItem({ event }: TimelineItemProps) {
  const status = event.status ?? "upcoming";

  const dotStyles = {
    past: "border-[#D1D5DB] bg-[#D1D5DB]",
    active: "border-[#FF4200] bg-[#FF4200] ring-4 ring-[#FF4200]/20",
    upcoming: "border-[#E5E7EB] bg-white",
  };

  const dateStyles = {
    past: "text-[#9CA3AF]",
    active: "text-[#FF4200] font-semibold",
    upcoming: "text-[#D1D5DB]",
  };

  return (
    <li
      className="relative pl-8"
      data-event-id={event.id}
      data-status={status}
    >
      {/* 타임라인 도트 */}
      <div
        className={`absolute left-[-6px] top-0 h-3 w-3 rounded-full border-2 ${dotStyles[status]}`}
      />

      {/* 날짜 */}
      <p className={`mb-2 text-xs ${dateStyles[status]}`}>
        {formatDate(event.date)}
      </p>

      {/* 카드 */}
      <TimelineCard event={event} />
    </li>
  );
}
