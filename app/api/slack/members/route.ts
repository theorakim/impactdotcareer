import { NextResponse } from "next/server";

/**
 * Slack 멤버 목록 API (Phase 3)
 * Slack API를 통해 워크스페이스 멤버 목록을 가져옵니다.
 */
export async function GET() {
  // TODO: Phase 3에서 Slack API 연동 구현
  return NextResponse.json({
    members: [],
    message: "Slack API 연동은 Phase 3에서 구현됩니다.",
  });
}
