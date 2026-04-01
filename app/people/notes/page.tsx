import Link from "next/link";

export default function PlanningNotesPage() {
  return (
    <section className="pb-8">
      {/* 뒤로가기 */}
      <Link
        href="/people"
        className="mb-6 inline-flex items-center gap-1.5 text-sm text-[#6B7280] hover:text-[#111827] transition-colors"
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
          <path d="M19 12H5" />
          <path d="M12 19l-7-7 7-7" />
        </svg>
        사람
      </Link>

      {/* 노트 본문 */}
      <div
        className="rounded-2xl p-6 shadow-sm"
        style={{
          backgroundColor: "#FFFBEB",
          backgroundImage:
            "repeating-linear-gradient(transparent, transparent 31px, #F3E8C0 31px, #F3E8C0 32px)",
          backgroundPositionY: "8px",
        }}
      >
        {/* 제목 */}
        <div className="mb-8">
          <h1
            className="text-2xl leading-tight text-[#3D2E1C]"
            style={{ fontFamily: "var(--font-chilgok)" }}
          >
            리더들의 기획노트
          </h1>
          <p className="mt-1 text-sm text-[#8B7355]">
            2026년, 커뮤니티 리더 그룹 워크숍에서
          </p>
        </div>

        {/* 섹션 1: 왜 시작했나 */}
        <div className="mb-8">
          <h2
            className="mb-3 text-lg text-[#3D2E1C]"
            style={{ fontFamily: "var(--font-chilgok)" }}
          >
            왜 시작했나
          </h2>
          <div className="space-y-3 text-[15px] leading-relaxed text-[#5C4A32]">
            <p>
              청년들이 임팩트 커리어를 선택할 때 가장 큰 동기부여가 되는 요소는
              &apos;건강하고 진취적인 현직자&apos;와의 만남이었습니다.
            </p>
            <p>
              단방향으로 정보를 전달하기보다, 현장의 생생한 이야기를 직접 듣는 것이
              훨씬 큰 도움이 된다는 것을 발견했습니다.
            </p>
            <p>
              그래서 리더 그룹이 직접 기획하고 운영하는 커뮤니티를
              시작해보기로 했습니다.
            </p>
          </div>
        </div>

        {/* 구분선 */}
        <div className="mb-8 border-b border-dashed border-[#D4C5A0]" />

        {/* 섹션 2: 꿈꾸는 모습 */}
        <div className="mb-8">
          <h2
            className="mb-3 text-lg text-[#3D2E1C]"
            style={{ fontFamily: "var(--font-chilgok)" }}
          >
            꿈꾸는 모습
          </h2>
          <p className="mb-4 text-sm text-[#8B7355]">
            프로젝트가 성공하면, 참여자들에게 이런 말을 듣고 싶습니다
          </p>
          <div className="space-y-2.5">
            {[
              "저도 임팩트 생태계에서 일하고 싶어요!",
              "덕분에 커리어 탐색을 시작했어요.",
              "임팩트와 커리어가 공존한다는 것을 체감했어요.",
              "이런 것도 커리어가 될 수 있어요?",
              "이 고민을 더 진척시키려면 누굴 만나면 좋을까요?",
              "따로 더 이야기 나누고 싶어요.",
              "이런 방법으로 사회문제를 해결하면서도 지속할 수 있군요.",
            ].map((quote) => (
              <div
                key={quote}
                className="flex items-start gap-2 rounded-lg bg-white/60 px-3 py-2"
              >
                <span className="mt-0.5 shrink-0 text-[#FF4200]">&ldquo;</span>
                <p
                  className="text-[15px] text-[#5C4A32]"
                  style={{ fontFamily: "var(--font-chilgok)" }}
                >{quote}</p>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <p className="mb-3 text-sm text-[#8B7355]">
              그리고 리더들은 이런 것을 꿈꿉니다
            </p>
            <div
              className="space-y-2 text-[15px] leading-relaxed text-[#5C4A32]"
              style={{ fontFamily: "var(--font-chilgok)" }}
            >
              <p>임팩트 커리어가 당연한 세상.</p>
              <p>생태계 안에서 후배양성과 동료 문화가 정착되는 것.</p>
              <p>
                더 커진 임팩트 동료 네트워크, 이전과 다르고 더 다양하고 넓어지는
                생태계.
              </p>
              <p>
                청년들이 옳다고 믿는 일을 하며 행복하게 살아가는 사회.
              </p>
              <p>진짜 변화를 만들어가는 임팩트 업계.</p>
            </div>
          </div>
        </div>

        {/* 구분선 */}
        <div className="mb-8 border-b border-dashed border-[#D4C5A0]" />

        {/* 섹션 3: 10가지 약속 */}
        <div>
          <h2
            className="mb-3 text-lg text-[#3D2E1C]"
            style={{ fontFamily: "var(--font-chilgok)" }}
          >
            10가지 약속
          </h2>
          <p className="mb-4 text-sm text-[#8B7355]">
            프로젝트를 만들어가며 우리가 지키기로 한 것들입니다
          </p>
          <ol className="space-y-3">
            {[
              "숫자가 아니라 우리가 생각하는 장면에 집중합니다. 집착하지 않고 즐거운 과정이 될 수 있도록.",
              "적극적으로 프로젝트를 알립니다.",
              "프로젝트 참여자가 갖고 있는 '걸림돌과 장애물'을 이해합니다.",
              "자신의 일에 대한 본질과 구조화에 대해 이해합니다.",
              "참여자에게 답이 아닌 질문을 던져줍니다. 새로운 생각을 능동적으로 할 수 있도록.",
              "안전한 학습의 형태를 통해 지식을 습득할 수 있게 합니다.",
              "뜬구름 잡지 않고 현실을 바라봅니다.",
              "리더와 참여자 모두 만족할 수 있는 것을 만듭니다.",
              "임팩트 생태계 관점에서 만들고 제공합니다. 결국 우리의 동료가 될 수 있도록.",
              "임팩트 커리어에 대해 쉬운 언어로 설명하는 것을 지향하되, 일의 모호함을 유지할 수 있는 균형을 찾습니다.",
            ].map((item, i) => (
              <li key={i} className="flex gap-3">
                <span
                  className="mt-0.5 shrink-0 text-base font-semibold text-[#FF4200]"
                  style={{ fontFamily: "var(--font-chilgok)" }}
                >
                  {i + 1}.
                </span>
                <p
                  className="text-[15px] leading-relaxed text-[#5C4A32]"
                  style={{ fontFamily: "var(--font-chilgok)" }}
                >
                  {item}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
