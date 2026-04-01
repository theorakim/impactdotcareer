import Link from "next/link";
import LeaderCard from "@/components/people/LeaderCard";
import { getLeaders } from "@/lib/content";

export default function PeoplePage() {
  const leaders = getLeaders();

  return (
    <section>
      {/* 리더 그룹 */}
      <div className="mb-8">
        <div className="mb-6">
          <h2 className="text-xl font-bold text-[#111827]">사람</h2>
          <p className="mt-1 text-sm text-[#6B7280]">
            이 커뮤니티를 기획하고 운영하는 사람들
          </p>
        </div>

        <h3 className="mb-3 text-base font-semibold text-[#111827]">
          리더 그룹
        </h3>
        <div className="space-y-3">
          {leaders.map((leader) => (
            <LeaderCard key={leader.id} leader={leader} />
          ))}
        </div>

        {/* 기획노트 진입 카드 */}
        <Link href="/people/notes" className="group mt-4 block">
          <div
            className="relative overflow-hidden rounded-xl p-4 shadow-sm transition-shadow group-hover:shadow-md"
            style={{
              backgroundColor: "#FFFBEB",
              backgroundImage:
                "repeating-linear-gradient(transparent, transparent 31px, #F3E8C0 31px, #F3E8C0 32px)",
              backgroundPositionY: "8px",
            }}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="#8B7355"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M12 20h9" />
                  <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4L16.5 3.5z" />
                </svg>
                <div>
                  <p
                    className="text-base text-[#3D2E1C]"
                    style={{ fontFamily: "var(--font-chilgok)" }}
                  >
                    리더들의 기획노트
                  </p>
                  <p className="text-xs text-[#8B7355]">
                    왜 시작했고, 무엇을 꿈꾸는지
                  </p>
                </div>
              </div>
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="#8B7355"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="transition-transform group-hover:translate-x-0.5"
                aria-hidden="true"
              >
                <path d="M5 12h14" />
                <path d="M12 5l7 7-7 7" />
              </svg>
            </div>
          </div>
        </Link>
      </div>

      {/* Slack 조인 CTA */}
      <div className="mb-8 rounded-xl bg-[#FFF7ED] p-6 text-center">
        <h3 className="text-base font-semibold text-[#111827]">
          함께하고 싶다면
        </h3>
        <p className="mt-2 text-sm text-[#6B7280]">
          임팩트닷커리어 Slack에서 2,000명 이상의 멤버들과 이야기 나눠보세요.
        </p>
        <a
          href="https://impactcareercommunity.slack.com"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:opacity-90"
          style={{ backgroundColor: "#FF4200" }}
        >
          <svg
            width="18"
            height="18"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
          >
            <path
              d="M5.042 15.165a2.528 2.528 0 0 1-2.52 2.523A2.528 2.528 0 0 1 0 15.165a2.527 2.527 0 0 1 2.522-2.52h2.52v2.52zm1.271 0a2.527 2.527 0 0 1 2.521-2.52 2.527 2.527 0 0 1 2.521 2.52v6.313A2.528 2.528 0 0 1 8.834 24a2.528 2.528 0 0 1-2.521-2.522v-6.313z"
              fill="currentColor"
            />
            <path
              d="M8.834 5.042a2.528 2.528 0 0 1-2.521-2.52A2.528 2.528 0 0 1 8.834 0a2.528 2.528 0 0 1 2.521 2.522v2.52H8.834zm0 1.271a2.527 2.527 0 0 1 2.521 2.521 2.527 2.527 0 0 1-2.521 2.521H2.522A2.528 2.528 0 0 1 0 8.834a2.528 2.528 0 0 1 2.522-2.521h6.312z"
              fill="currentColor"
            />
            <path
              d="M18.956 8.834a2.528 2.528 0 0 1 2.522-2.521A2.528 2.528 0 0 1 24 8.834a2.528 2.528 0 0 1-2.522 2.521h-2.522V8.834zm-1.27 0a2.528 2.528 0 0 1-2.522 2.521 2.527 2.527 0 0 1-2.521-2.521V2.522A2.527 2.527 0 0 1 15.165 0a2.528 2.528 0 0 1 2.521 2.522v6.312z"
              fill="currentColor"
            />
            <path
              d="M15.165 18.956a2.528 2.528 0 0 1 2.521 2.522A2.528 2.528 0 0 1 15.165 24a2.527 2.527 0 0 1-2.521-2.522v-2.522h2.521zm0-1.27a2.527 2.527 0 0 1-2.521-2.522 2.528 2.528 0 0 1 2.521-2.521h6.313A2.528 2.528 0 0 1 24 15.165a2.528 2.528 0 0 1-2.522 2.521h-6.313z"
              fill="currentColor"
            />
          </svg>
          Slack 참여하기
        </a>
      </div>

      {/* Slack 멤버 (Phase 3 placeholder) */}
      <div>
        <h3 className="mb-3 text-base font-semibold text-[#111827]">
          커뮤니티 멤버
        </h3>
        <div className="rounded-lg border border-dashed border-[#E5E7EB] p-8 text-center">
          <svg
            width="40"
            height="40"
            viewBox="0 0 24 24"
            fill="none"
            stroke="#D1D5DB"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="mx-auto"
            aria-hidden="true"
          >
            <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
            <circle cx="9" cy="7" r="4" />
            <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
            <path d="M16 3.13a4 4 0 0 1 0 7.75" />
          </svg>
          <p className="mt-3 text-sm text-[#9CA3AF]">
            Slack 연동 후 멤버 목록이 여기에 표시됩니다.
          </p>
          <p className="mt-1 text-xs text-[#D1D5DB]">Phase 3에서 구현 예정</p>
        </div>
      </div>
    </section>
  );
}
