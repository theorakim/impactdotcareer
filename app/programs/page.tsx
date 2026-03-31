import ProgramCard from "@/components/programs/ProgramCard";
import { getAllPrograms } from "@/lib/content";

export default function ProgramsPage() {
  const programs = getAllPrograms();

  return (
    <section>
      <div className="mb-6">
        <h2 className="text-xl font-bold text-[#111827]">프로그램</h2>
        <p className="mt-1 text-sm text-[#6B7280]">
          임팩트닷커리어 커뮤니티가 운영하는 프로그램들
        </p>
      </div>
      <div className="space-y-3">
        {programs.map((program) => (
          <ProgramCard key={program.slug} program={program} />
        ))}
      </div>
    </section>
  );
}
