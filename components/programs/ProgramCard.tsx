import Link from "next/link";
import type { Program } from "@/types";

interface ProgramCardProps {
  program: Program;
}

function getNextRoundDate(program: Program): string | null {
  if (!program.rounds) return null;
  const now = new Date();
  now.setHours(0, 0, 0, 0);
  const upcoming = program.rounds
    .filter((r) => new Date(r.date) >= now)
    .sort((a, b) => new Date(a.date).getTime() - new Date(b.date).getTime());
  if (upcoming.length === 0) return null;
  const d = new Date(upcoming[0].date);
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

export default function ProgramCard({ program }: ProgramCardProps) {
  const nextDate = getNextRoundDate(program);

  return (
    <Link
      href={`/programs/${program.slug}`}
      className="block rounded-xl border border-[#E5E7EB] p-4 transition-shadow hover:shadow-md active:scale-[0.98]"
    >
      <div className="flex items-start gap-3">
        {program.emoji && (
          <span className="text-2xl leading-none">{program.emoji}</span>
        )}
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-[#111827]">{program.title}</h3>
          <p className="mt-1 text-sm text-[#6B7280]">
            {program.shortDescription}
          </p>

          {/* 키워드 태그 */}
          {program.keywords && program.keywords.length > 0 && (
            <div className="mt-2 flex flex-wrap gap-1.5">
              {program.keywords.map((kw) => (
                <span
                  key={kw}
                  className="rounded-full bg-[#F3F4F6] px-2 py-0.5 text-[10px] font-medium text-[#6B7280]"
                >
                  {kw}
                </span>
              ))}
            </div>
          )}

          {/* 하단: 담당 리더 + 다음 회차 */}
          <div className="mt-3 flex items-center gap-3 text-xs">
            {program.leaders && program.leaders.length > 0 && (
              <span className="text-[#9CA3AF]">
                담당: {program.leaders.join(", ")}
              </span>
            )}
            {nextDate && (
              <span className="font-medium" style={{ color: "#FF4200" }}>
                다음 회차 {nextDate}
              </span>
            )}
            {!nextDate && program.isRecurring && program.rounds && program.rounds.length > 0 && (
              <span className="text-[#D1D5DB]">
                {program.rounds.length}회 진행됨
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
