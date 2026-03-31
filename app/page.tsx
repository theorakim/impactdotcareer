import Timeline from "@/components/timeline/Timeline";
import { getTimelineEvents } from "@/lib/timeline";

export default function HomePage() {
  const events = getTimelineEvents();

  return (
    <section>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-[#111827]">타임라인</h2>
        <p className="mt-1 text-sm text-[#6B7280]">
          임팩트닷커리어 커뮤니티의 모든 일정을 한눈에
        </p>
      </div>
      <Timeline events={events} />
    </section>
  );
}
