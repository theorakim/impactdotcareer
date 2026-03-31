import Image from "next/image";
import type { Leader } from "@/types";

interface LeaderCardProps {
  leader: Leader;
}

export default function LeaderCard({ leader }: LeaderCardProps) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-[#E5E7EB] p-4">
      {/* 프로필 아바타 */}
      {leader.profileImage ? (
        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full">
          <Image
            src={leader.profileImage}
            alt={leader.name}
            fill
            className="object-cover"
            sizes="48px"
          />
        </div>
      ) : (
        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#FF4200]/10 text-lg font-bold text-[#FF4200]">
          {leader.name.charAt(0)}
        </div>
      )}
      <div className="min-w-0 flex-1">
        <div className="flex items-center gap-2">
          <h3 className="font-semibold text-[#111827]">{leader.name}</h3>
          {leader.nickname && (
            <span className="text-xs text-[#9CA3AF]">({leader.nickname})</span>
          )}
          {leader.links?.linkedin && (
            <a
              href={leader.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9CA3AF] hover:text-[#6B7280]"
              aria-label={`${leader.name} LinkedIn`}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
            </a>
          )}
          {leader.links?.website && (
            <a
              href={leader.links.website}
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#9CA3AF] hover:text-[#6B7280]"
              aria-label={`${leader.name} 웹사이트`}
            >
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </a>
          )}
        </div>
        {leader.keywords && leader.keywords.length > 0 && (
          <div className="mt-1 flex flex-wrap gap-1">
            {leader.keywords.map((kw) => (
              <span
                key={kw}
                className="rounded-full bg-[#FF4200]/10 px-2 py-0.5 text-[10px] font-medium text-[#FF4200]"
              >
                {kw}
              </span>
            ))}
          </div>
        )}
        <p className="mt-1.5 text-sm leading-relaxed text-[#6B7280]">
          {leader.bio}
        </p>
      </div>
    </div>
  );
}
