import Link from "next/link";
import type { TimelineEvent } from "@/types";

interface TimelineCardProps {
  event: TimelineEvent;
}

export default function TimelineCard({ event }: TimelineCardProps) {
  const status = event.status ?? "upcoming";

  const cardStyles = {
    past: "border-l-[#D1D5DB] bg-[#F9FAFB]",
    active: "border-l-[#FF4200] bg-[#FFF7ED] shadow-sm",
    upcoming: "border-l-[#E5E7EB] bg-white",
  };

  const titleStyles = {
    past: "text-[#6B7280]",
    active: "text-[#111827]",
    upcoming: "text-[#9CA3AF]",
  };

  const content = (
    <div className={`rounded-lg border-l-4 p-4 ${cardStyles[status]}`}>
      {/* 프로그램명 + subtitle */}
      <h3 className={`text-sm font-semibold ${titleStyles[status]}`}>
        {event.title}
      </h3>
      {event.subtitle && (
        <p
          className={`mt-0.5 text-xs ${status === "active" ? "text-[#FF4200]" : "text-[#9CA3AF]"}`}
        >
          {event.subtitle}
        </p>
      )}

      {/* 시간, 장소 */}
      {(event.time || event.location) && (
        <div className="mt-2 flex flex-wrap gap-x-3 gap-y-1 text-xs text-[#6B7280]">
          {event.time && (
            <span className="flex items-center gap-1">
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="10" />
                <polyline points="12 6 12 12 16 14" />
              </svg>
              {event.time}
            </span>
          )}
          {event.location && (
            <span className="flex items-center gap-1">
              <svg
                width="12"
                height="12"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                <circle cx="12" cy="10" r="3" />
              </svg>
              {event.location}
            </span>
          )}
        </div>
      )}

      {/* featuredPerson */}
      {event.featuredPerson && (
        <p className="mt-2 flex items-center gap-1 text-xs font-medium text-[#6B7280]">
          <svg
            width="12"
            height="12"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
            <circle cx="12" cy="7" r="4" />
          </svg>
          {event.featuredPerson}
        </p>
      )}

      {/* description */}
      <p
        className={`mt-2 text-xs leading-relaxed ${status === "past" ? "text-[#9CA3AF]" : "text-[#6B7280]"}`}
      >
        {event.description}
      </p>

      {/* 상태별 CTA */}
      <div className="mt-3">
        {status === "past" && event.reviewLink && (
          <span className="text-xs font-medium text-[#6B7280] underline underline-offset-2">
            후기 보기
          </span>
        )}
        {status === "active" && event.applyLink && (
          <span className="inline-block rounded-full bg-[#FF4200] px-3 py-1 text-xs font-semibold text-white">
            신청하기
          </span>
        )}
        {status === "active" && !event.applyLink && event.type === "milestone" && (
          <span className="inline-block rounded-full bg-[#FF4200]/10 px-3 py-1 text-xs font-semibold text-[#FF4200]">
            오늘
          </span>
        )}
        {status === "upcoming" && (
          <span className="text-xs font-medium text-[#D1D5DB]">
            coming soon
          </span>
        )}
      </div>
    </div>
  );

  // 프로그램 카드면 링크로 감싸기
  if (event.programSlug) {
    return (
      <Link
        href={`/programs/${event.programSlug}`}
        className="block transition-transform active:scale-[0.98]"
      >
        {content}
      </Link>
    );
  }

  return content;
}
