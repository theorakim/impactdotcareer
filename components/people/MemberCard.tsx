import type { SlackMember } from "@/types";

interface MemberCardProps {
  member: SlackMember;
}

export default function MemberCard({ member }: MemberCardProps) {
  return (
    <div className="flex items-center gap-3 rounded-lg border border-border p-3">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-surface text-sm font-medium text-muted">
        {member.displayName.charAt(0)}
      </div>
      <div>
        <p className="text-sm font-medium text-foreground">
          {member.displayName}
        </p>
        {member.title && (
          <p className="text-xs text-muted">{member.title}</p>
        )}
      </div>
    </div>
  );
}
