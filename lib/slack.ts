import type { SlackMember } from "@/types";

/**
 * Slack API 클라이언트 (Phase 3)
 *
 * 환경변수:
 * - SLACK_BOT_TOKEN: Slack Bot User OAuth Token
 * - SLACK_WORKSPACE_ID: Slack 워크스페이스 ID
 */

const SLACK_API_BASE = "https://slack.com/api";

/**
 * Slack 워크스페이스 멤버 목록을 가져옵니다.
 */
export async function getSlackMembers(): Promise<SlackMember[]> {
  const token = process.env.SLACK_BOT_TOKEN;

  if (!token) {
    console.warn("SLACK_BOT_TOKEN이 설정되지 않았습니다.");
    return [];
  }

  try {
    const response = await fetch(`${SLACK_API_BASE}/users.list`, {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
    });

    const data = await response.json();

    if (!data.ok) {
      console.error("Slack API 오류:", data.error);
      return [];
    }

    return (data.members ?? [])
      .filter(
        (m: { is_bot: boolean; deleted: boolean }) => !m.is_bot && !m.deleted
      )
      .map(
        (m: {
          id: string;
          name: string;
          profile: {
            display_name?: string;
            image_72?: string;
            title?: string;
          };
        }): SlackMember => ({
          id: m.id,
          name: m.name,
          displayName: m.profile?.display_name || m.name,
          profileImage: m.profile?.image_72,
          title: m.profile?.title,
        })
      );
  } catch (error) {
    console.error("Slack 멤버 목록 조회 실패:", error);
    return [];
  }
}
