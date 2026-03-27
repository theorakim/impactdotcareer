import type { Round } from "@/types";

interface RoundCardProps {
  round: Round;
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr);
  return `${date.getFullYear()}.${date.getMonth() + 1}.${date.getDate()}`;
}

export default function RoundCard({ round }: RoundCardProps) {
  const isPast = round.status === "past" || (!round.status && new Date(round.date) < new Date());

  return (
    <div
      className={`rounded-lg border p-3 ${
        isPast
          ? "border-[#E5E7EB] bg-[#F9FAFB]"
          : "border-[#FF4200]/20 bg-[#FFF7ED]"
      }`}
    >
      <div className="flex items-center justify-between">
        <span
          className={`text-xs font-medium ${isPast ? "text-[#9CA3AF]" : "text-[#FF4200]"}`}
        >
          #{round.number}회
        </span>
        <span className="text-xs text-[#9CA3AF]">
          {formatDate(round.date)}
        </span>
      </div>
      <h4
        className={`mt-1 text-sm font-medium ${isPast ? "text-[#6B7280]" : "text-[#111827]"}`}
      >
        {round.title}
      </h4>
      {round.summary && (
        <p className="mt-1 text-xs text-[#9CA3AF]">{round.summary}</p>
      )}
      {!isPast && !round.summary && (
        <p className="mt-1 text-xs text-[#D1D5DB]">coming soon</p>
      )}
    </div>
  );
}
