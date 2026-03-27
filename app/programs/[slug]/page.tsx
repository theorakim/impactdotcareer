import { notFound } from "next/navigation";
import Link from "next/link";
import { getProgramBySlug, getAllPrograms } from "@/lib/content";
import RoundCard from "@/components/programs/RoundCard";

interface ProgramDetailPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  const programs = getAllPrograms();
  return programs.map((p) => ({ slug: p.slug }));
}

export default async function ProgramDetailPage({
  params,
}: ProgramDetailPageProps) {
  const { slug } = await params;
  const program = getProgramBySlug(slug);

  if (!program) {
    notFound();
  }

  return (
    <section>
      {/* 뒤로가기 */}
      <Link
        href="/programs"
        className="mb-4 inline-flex items-center gap-1 text-sm text-[#6B7280] hover:text-[#111827]"
      >
        <svg
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <polyline points="15 18 9 12 15 6" />
        </svg>
        프로그램 목록
      </Link>

      {/* 프로그램 헤더 */}
      <div className="mb-6">
        {program.emoji && (
          <span className="text-4xl leading-none">{program.emoji}</span>
        )}
        <h2 className="mt-3 text-xl font-bold text-[#111827]">
          {program.title}
        </h2>

        {/* 키워드 */}
        {program.keywords && program.keywords.length > 0 && (
          <div className="mt-2 flex flex-wrap gap-1.5">
            {program.keywords.map((kw) => (
              <span
                key={kw}
                className="rounded-full bg-[#F3F4F6] px-2.5 py-0.5 text-xs font-medium text-[#6B7280]"
              >
                {kw}
              </span>
            ))}
          </div>
        )}
      </div>

      {/* 기획 의도 */}
      <div className="mb-6">
        <h3 className="mb-2 text-base font-semibold text-[#111827]">
          프로그램 소개
        </h3>
        <p className="text-sm leading-relaxed text-[#6B7280]">
          {program.description}
        </p>
      </div>

      {/* 프로그램 정보 */}
      <div className="mb-6 rounded-lg bg-[#F9FAFB] p-4">
        <h3 className="mb-3 text-sm font-semibold text-[#111827]">
          프로그램 정보
        </h3>
        <dl className="space-y-2 text-sm">
          {program.format && (
            <div className="flex gap-3">
              <dt className="w-16 shrink-0 text-[#9CA3AF]">형식</dt>
              <dd className="text-[#6B7280]">{program.format}</dd>
            </div>
          )}
          {program.targetAudience && (
            <div className="flex gap-3">
              <dt className="w-16 shrink-0 text-[#9CA3AF]">대상</dt>
              <dd className="text-[#6B7280]">{program.targetAudience}</dd>
            </div>
          )}
          {program.leaders && program.leaders.length > 0 && (
            <div className="flex gap-3">
              <dt className="w-16 shrink-0 text-[#9CA3AF]">담당</dt>
              <dd className="text-[#6B7280]">{program.leaders.join(", ")}</dd>
            </div>
          )}
        </dl>
      </div>

      {/* 회차 아카이빙 */}
      {program.rounds && program.rounds.length > 0 && (
        <div>
          <h3 className="mb-3 text-base font-semibold text-[#111827]">
            {program.isRecurring ? "회차 아카이빙" : "일정"}
          </h3>
          <div className="space-y-2">
            {program.rounds.map((round) => (
              <RoundCard key={round.number} round={round} />
            ))}
          </div>
        </div>
      )}

      {/* 회차 없는 비반복 프로그램 */}
      {(!program.rounds || program.rounds.length === 0) && (
        <div className="rounded-lg border border-dashed border-[#E5E7EB] p-6 text-center">
          <p className="text-sm text-[#9CA3AF]">
            아직 등록된 일정이 없습니다.
          </p>
        </div>
      )}
    </section>
  );
}
