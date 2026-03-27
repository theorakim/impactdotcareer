# 임팩트닷커리어 커뮤니티

## 프로젝트 개요
임팩트닷커리어 커뮤니티의 모바일 퍼스트 웹앱. 타임라인 중심의 커뮤니티 대시보드.
6명의 커뮤니티 리더 그룹이 직접 기획하고 운영하는 커뮤니티 사이트.

## 기술 스택
- Next.js 15 (App Router)
- TypeScript
- Tailwind CSS (모바일 퍼스트)
- MDX (콘텐츠)
- Slack Web API (멤버 연동)
- PWA 지원

## 디자인 토큰
- Primary: `#FF4200` (임팩트닷커리어 오렌지)
- 메인 사이트: `impact.career`
- 서브도메인 목표: `community.impact.career`

## 콘텐츠 소스
- PDF: `/Users/minseok/Desktop/workspace/⭐2026 커뮤니티 리더 그룹.pdf`
- 콘텐츠 관리: `content/` 디렉토리 MDX 파일

## 빌드 & 실행
```bash
npm run dev    # 개발 서버
npm run build  # 프로덕션 빌드
```

## 하네스 구성
- 에이전트: `.claude/agents/` (scaffolder, ui-developer, content-architect, integrator)
- 오케스트레이터: `.claude/skills/build-leaders-site/skill.md`
- 빌드 실행: `/build` 또는 "사이트 만들기"
