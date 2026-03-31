import fs from "fs";
import path from "path";
import type { Program, Leader, TimelineEvent, Round } from "@/types";

// ──────────────────────────────────────────────
// Frontmatter 파서 (gray-matter 없이 동작)
// ──────────────────────────────────────────────

interface ParsedMdx<T = Record<string, unknown>> {
  frontmatter: T;
  content: string;
}

/**
 * MDX/MD 파일의 YAML frontmatter를 간단히 파싱합니다.
 * gray-matter 패키지 없이 동작하는 경량 파서예요.
 */
function parseFrontmatter<T = Record<string, unknown>>(
  raw: string
): ParsedMdx<T> {
  const fmRegex = /^---\s*\n([\s\S]*?)\n---\s*\n?([\s\S]*)$/;
  const match = raw.match(fmRegex);

  if (!match) {
    return { frontmatter: {} as T, content: raw };
  }

  const yamlBlock = match[1];
  const content = match[2];
  const data: Record<string, unknown> = {};

  for (const line of yamlBlock.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;

    const colonIdx = trimmed.indexOf(":");
    if (colonIdx === -1) continue;

    const key = trimmed.slice(0, colonIdx).trim();
    let value: unknown = trimmed.slice(colonIdx + 1).trim();

    // 문자열 (따옴표 제거)
    if (
      typeof value === "string" &&
      ((value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'")))
    ) {
      value = (value as string).slice(1, -1);
    }
    // 배열 (인라인 YAML: ["a", "b"])
    else if (typeof value === "string" && value.startsWith("[")) {
      try {
        value = JSON.parse(value);
      } catch {
        // JSON 파싱 실패 시 문자열 그대로
      }
    }
    // 숫자
    else if (typeof value === "string" && /^\d+$/.test(value)) {
      value = parseInt(value, 10);
    }
    // boolean
    else if (value === "true") value = true;
    else if (value === "false") value = false;

    data[key] = value;
  }

  return { frontmatter: data as T, content };
}

// ──────────────────────────────────────────────
// 파일 시스템 유틸리티
// ──────────────────────────────────────────────

const CONTENT_DIR = path.join(process.cwd(), "content");

function readFileIfExists(filePath: string): string | null {
  try {
    return fs.readFileSync(filePath, "utf-8");
  } catch {
    return null;
  }
}

// ──────────────────────────────────────────────
// 타임라인
// ──────────────────────────────────────────────

/**
 * content/timeline.json에서 타임라인 이벤트를 읽어옵니다.
 */
export function getTimelineEvents(): TimelineEvent[] {
  const filePath = path.join(CONTENT_DIR, "timeline.json");
  const raw = readFileIfExists(filePath);
  if (!raw) return [];

  try {
    const data = JSON.parse(raw);
    return (data.events || []) as TimelineEvent[];
  } catch {
    return [];
  }
}

// ──────────────────────────────────────────────
// 프로그램
// ──────────────────────────────────────────────

interface ProgramFrontmatter {
  title: string;
  slug: string;
  keywords?: string[];
  leaders?: string[];
  description?: string;
  targetAudience?: string;
  format?: string;
  schedule?: string;
  maxParticipants?: number;
  emoji?: string;
  isRecurring?: boolean;
  location?: string;
}

const PROGRAM_SLUGS = [
  "random-career-talk",
  "meet-now",
  "connect",
  "get-closer",
  "what-you-want",
] as const;

/**
 * content/programs/{slug}/index.mdx에서 프로그램 정보를 읽어옵니다.
 */
export function getAllPrograms(): Program[] {
  return PROGRAM_SLUGS.map((slug) => {
    const mdxPath = path.join(CONTENT_DIR, "programs", slug, "index.mdx");
    const raw = readFileIfExists(mdxPath);

    if (!raw) {
      return {
        slug,
        title: slug,
        shortDescription: "",
        description: "",
        isRecurring: false,
      };
    }

    const { frontmatter: fm } = parseFrontmatter<ProgramFrontmatter>(raw);
    const rounds = getRoundsForProgram(slug);

    return {
      slug: fm.slug || slug,
      title: fm.title || slug,
      shortDescription: fm.description || "",
      description: fm.description || "",
      emoji: fm.emoji,
      keywords: fm.keywords,
      leaders: fm.leaders,
      isRecurring: fm.isRecurring ?? false,
      rounds: rounds.length > 0 ? rounds : undefined,
      format: fm.format,
      targetAudience: fm.targetAudience,
      schedule: fm.schedule,
      maxParticipants: fm.maxParticipants,
      location: fm.location,
    };
  });
}

/**
 * slug로 프로그램을 찾아 반환합니다.
 */
export function getProgramBySlug(slug: string): Program | undefined {
  return getAllPrograms().find((p) => p.slug === slug);
}

// ──────────────────────────────────────────────
// 회차 (Rounds)
// ──────────────────────────────────────────────

interface RoundFrontmatter {
  date: string;
  round: number;
  title?: string;
  type?: string;
  location?: string;
  time?: string;
  featuredPeople?: string[];
  featuredOrganizations?: string[];
  participantCount?: number;
  photos?: string[];
}

/**
 * content/programs/{slug}/rounds/ 디렉토리에서 회차 MDX 파일들을 읽어옵니다.
 */
export function getRoundsForProgram(slug: string): Round[] {
  const roundsDir = path.join(CONTENT_DIR, "programs", slug, "rounds");

  try {
    if (!fs.existsSync(roundsDir)) return [];

    const files = fs.readdirSync(roundsDir).filter((f) => f.endsWith(".mdx"));

    const rounds: Round[] = [];

    for (const file of files) {
      const raw = readFileIfExists(path.join(roundsDir, file));
      if (!raw) continue;

      const { frontmatter: fm } = parseFrontmatter<RoundFrontmatter>(raw);
      const today = new Date().toISOString().split("T")[0];

      rounds.push({
        number: fm.round || 0,
        title: fm.title || `${fm.round}회차`,
        date: fm.date || file.replace(".mdx", ""),
        type: fm.type,
        location: fm.location,
        time: fm.time,
        contentPath: `content/programs/${slug}/rounds/${file}`,
        status: fm.date <= today ? "past" : "upcoming",
        featuredPeople: fm.featuredPeople,
        featuredOrganizations: fm.featuredOrganizations,
        participantCount: fm.participantCount,
        photos: fm.photos,
      });
    }

    return rounds.sort((a, b) => a.date.localeCompare(b.date));
  } catch {
    return [];
  }
}

// ──────────────────────────────────────────────
// 리더
// ──────────────────────────────────────────────

interface LeaderFrontmatter {
  name: string;
  nickname?: string;
  role: string;
  programs?: string[];
  image?: string;
  organization?: string;
  keywords?: string[];
  linkedin?: string;
  website?: string;
}

/**
 * content/leaders/ 디렉토리에서 리더 MDX 파일들을 읽어옵니다.
 */
export function getLeaders(): Leader[] {
  const leadersDir = path.join(CONTENT_DIR, "leaders");

  try {
    const files = fs.readdirSync(leadersDir).filter((f) => f.endsWith(".mdx"));

    return files.map((file) => {
      const raw = readFileIfExists(path.join(leadersDir, file));
      const id = file.replace(".mdx", "");

      if (!raw) {
        return {
          id,
          name: id,
          role: "",
          bio: "",
        };
      }

      const { frontmatter: fm, content } =
        parseFrontmatter<LeaderFrontmatter>(raw);

      // 본문에서 첫 번째 단락을 bio로 사용 (# 제목 다음 줄)
      const bioMatch = content.match(/^#.*\n\n([\s\S]*?)(?:\n\n|\n{|$)/);
      const bio = bioMatch
        ? bioMatch[1].trim()
        : "프로필 정보를 입력해주세요.";

      return {
        id,
        name: fm.name || id,
        nickname: fm.nickname,
        role: fm.role || "",
        bio,
        programs: fm.programs,
        organization: fm.organization,
        profileImage: fm.image,
        keywords: fm.keywords,
        links: (fm.linkedin || fm.website) ? {
          linkedin: fm.linkedin,
          website: fm.website,
        } : undefined,
      };
    });
  } catch {
    return [];
  }
}

/**
 * id로 리더를 찾아 반환합니다.
 */
export function getLeaderById(id: string): Leader | undefined {
  return getLeaders().find((l) => l.id === id);
}
