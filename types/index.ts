/** 타임라인에 표시되는 하나의 이벤트 */
export interface TimelineEvent {
  id: string;
  date: string; // ISO date string
  title: string;
  subtitle?: string;
  description: string;
  time?: string; // e.g. "19:00-21:00"
  location?: string;
  type: "program" | "milestone" | "announcement";
  programSlug?: string;
  roundNumber?: number;
  status?: "past" | "active" | "upcoming"; // computed at render time
  reviewLink?: string;
  applyLink?: string;
  featuredPerson?: string;
}

/** 프로그램 정의 */
export interface Program {
  slug: string;
  title: string;
  shortDescription: string;
  description: string;
  emoji?: string;
  keywords?: string[];
  leaders?: string[]; // 담당 리더 id 배열
  isRecurring: boolean; // 회차가 있는 프로그램인지
  rounds?: Round[];
  format?: string; // 프로그램 형식 설명
  targetAudience?: string; // "신입" | "경력" | "모두"
  schedule?: string; // 일정 설명
  maxParticipants?: number;
  location?: string;
}

/** 프로그램의 회차 */
export interface Round {
  number: number;
  title: string;
  date: string;
  type?: string; // "콘텐츠" | "티타임" 등
  location?: string;
  time?: string;
  summary?: string;
  contentPath?: string; // MDX 파일 경로
  status?: "past" | "upcoming";
  featuredPeople?: string[];
  featuredOrganizations?: string[];
  participantCount?: number;
  photos?: string[];
}

/** 리더 정보 */
export interface Leader {
  id: string;
  name: string;
  nickname?: string;
  role: string;
  bio: string;
  programs?: string[]; // 담당 프로그램 slug 배열
  organization?: string;
  profileImage?: string;
  keywords?: string[];
  links?: {
    linkedin?: string;
    instagram?: string;
    website?: string;
  };
}

/** Slack 멤버 (Phase 3) */
export interface SlackMember {
  id: string;
  name: string;
  displayName: string;
  profileImage?: string;
  title?: string;
}

/** 탭 네비게이션 아이템 */
export interface TabItem {
  label: string;
  href: string;
  icon: string;
}

/** 프로그램 slug 리터럴 타입 */
export type ProgramSlug =
  | "random-career-talk"
  | "meet-now"
  | "connect"
  | "get-closer"
  | "what-you-want";
