---
name: build-leaders-site
description: "임팩트닷커리어 커뮤니티 사이트를 빌드하는 오케스트레이터. /build, 사이트 만들기, 빌드 시작."
---

# Build Community Site — 임팩트닷커리어 커뮤니티 사이트 빌드 오케스트레이터

임팩트닷커리어 커뮤니티의 모바일 퍼스트 웹앱을 빌드하는 통합 오케스트레이터.
루트임팩트(임팩트닷커리어 운영사)가 주관·지원하고, 6명의 커뮤니티 리더 그룹이 직접 기획·운영한다. 사이트는 커뮤니티 참여자를 위한 것이며, 리더 그룹은 운영 주체로서 소개된다.

## 실행 모드: 서브 에이전트

파일 시스템 충돌 방지와 강한 순차 의존성 때문에 서브 에이전트 모드 사용.

## 에이전트 구성

| 에이전트 | subagent_type | 역할 | Phase |
|---------|--------------|------|-------|
| scaffolder | scaffolder | Next.js 프로젝트 초기 설정 | 1 |
| ui-developer | ui-developer | 모바일 퍼스트 UI 컴포넌트 구현 | 2 |
| content-architect | content-architect | MDX 콘텐츠 생성 | 2 |
| integrator | integrator | Slack API + PWA + 배포 | 3 |

## 프로젝트 정보

- **경로**: `/Users/minseok/Desktop/workspace/impactdotcareer`
- **PDF 소스**: `/Users/minseok/Desktop/workspace/⭐2026 커뮤니티 리더 그룹.pdf`
- **메인 사이트**: `impact.career` (Rails + Turbo, Primary: #FF4200)
- **서브도메인 목표**: `community.impact.career`
- **사이트 성격**: 커뮤니티 참여자를 위한 사이트. 루트임팩트(임팩트닷커리어 운영사)가 주관·지원하고, 6명의 커뮤니티 리더 그룹이 직접 기획·운영한다는 구조

## 사이트 구조

3개 탭 구성의 모바일 퍼스트 커뮤니티 대시보드:

### 탭 1: 타임라인 (홈, `/`)
- 오늘 기준 자동 스크롤
- 위로 = 과거 (아카이빙), 아래로 = 미래 (예정)
- 카드 상태: past(회색) / active(오렌지) / upcoming(연한 톤)
- 카드 탭 → 프로그램 상세

### 탭 2: 프로그램 (`/programs`)
- 5개 프로그램 카드 리스트 (나의 커리어 이야기, 우리 지금 만나, 서로 연결, 친해지길 바라, 네가 진짜로 원하는 일이 뭐야)
- 각 카드: 프로그램명, 키워드 태그, 담당 리더, 다음 회차
- `/programs/[slug]`: 소개 + 회차별 아카이빙

### 탭 3: 사람 (`/people`)
- 운영진(리더 그룹) 6명 프로필 — "이 커뮤니티를 기획하고 운영하는 사람들"
- (Phase 3) 커뮤니티 멤버 카드 (Slack API)
- 슬랙 조인 CTA

## 워크플로우

### Phase 0: 사전 확인
1. 프로젝트 디렉토리 상태 확인 (빈 디렉토리인지, 기존 파일 있는지)
2. Node.js / npm 버전 확인 (`node -v`, `npm -v`)
3. 사용자에게 Phase별 진행 의사 확인

### Phase 1: 스캐폴딩

**실행 방식:** 순차 (단일 에이전트)

```
Agent(
  name: "scaffolder",
  subagent_type: "scaffolder",
  prompt: "
    /Users/minseok/Desktop/workspace/impactdotcareer 경로에
    임팩트닷커리어 커뮤니티 사이트의 Next.js 프로젝트를 스캐폴딩해줘.
    이 사이트는 커뮤니티 참여자를 위한 것이고, 6명의 리더 그룹이 기획·운영한다.

    요구사항:
    1. create-next-app으로 Next.js App Router + TypeScript + Tailwind 프로젝트 생성
    2. @next/mdx 설치 및 설정
    3. 에이전트 정의(.claude/agents/scaffolder.md)에 명시된 폴더 구조 생성
    4. Tailwind config에 임팩트닷커리어 디자인 토큰 추가 (primary: #FF4200)
    5. Pretendard 폰트 설정
    6. PWA manifest.json 기본 파일 생성
    7. 각 페이지/컴포넌트에 기본 보일러플레이트 코드 작성
    8. types/index.ts에 공통 타입 정의

    완료 후 npm run build로 빌드 성공 확인.
  ",
  run_in_background: false
)
```

**완료 조건:** `npm run build` 성공

### Phase 2: UI 구현 + 콘텐츠 생성 (병렬)

**실행 방식:** 병렬 (2개 에이전트 동시)

```
# 에이전트 1: UI 개발
Agent(
  name: "ui-developer",
  subagent_type: "ui-developer",
  prompt: "
    /Users/minseok/Desktop/workspace/impactdotcareer 프로젝트의
    UI 컴포넌트와 페이지를 구현해줘.

    에이전트 정의(.claude/agents/ui-developer.md)를 참조하여:

    1. 하단 탭 네비게이션 (타임라인/프로그램/사람)
       - 고정 하단 바, 활성 탭 오렌지, iOS safe-area 대응
    2. 타임라인 페이지 (app/page.tsx)
       - content/timeline.json 데이터 사용
       - 오늘 날짜 기준 자동 스크롤 (useEffect + scrollIntoView)
       - 카드 상태별 스타일 (past/active/upcoming)
       - 세로 타임라인 라인 + 날짜 dot
    3. 프로그램 목록 페이지 (app/programs/page.tsx)
       - content/programs/*/index.mdx 데이터 사용
       - 카드형 리스트, 키워드 태그 표시
    4. 프로그램 상세 페이지 (app/programs/[slug]/page.tsx)
       - MDX 렌더링 + 회차 목록
    5. 사람 페이지 (app/people/page.tsx)
       - 리더 카드 그리드 (content/leaders/*.mdx)
       - 슬랙 조인 CTA 버튼
    6. 미니 헤더 (로고 + 슬랙 아이콘)

    모바일 퍼스트로 구현. 기본이 375px, sm: 이상으로 확장.
    content/ 디렉토리의 데이터가 아직 없으면 하드코딩된 mock 데이터로 먼저 구현.
    나중에 content-architect가 실제 데이터를 넣으면 자동으로 반영되도록 데이터 로딩 로직 분리.

    완료 후 npm run build로 빌드 성공 확인.
  ",
  run_in_background: true
)

# 에이전트 2: 콘텐츠 생성
Agent(
  name: "content-architect",
  subagent_type: "content-architect",
  prompt: "
    /Users/minseok/Desktop/workspace/impactdotcareer 프로젝트의
    콘텐츠 파일들을 생성해줘.

    PDF 소스: /Users/minseok/Desktop/workspace/⭐2026 커뮤니티 리더 그룹.pdf
    이 PDF를 Read 도구로 읽고 데이터를 추출해서 아래 파일들을 생성해.

    에이전트 정의(.claude/agents/content-architect.md)를 참조하여:

    1. content/timeline.json — 타임라인 이벤트 (프로그램만, 리더그룹 모임 제외. 에이전트 정의에 있는 데이터 참조)
    2. content/programs/random-career-talk/index.mdx — 나의 커리어 이야기
    3. content/programs/meet-now/index.mdx — 우리 지금 만나
    4. content/programs/connect/index.mdx — 서로 연결
    5. content/programs/get-closer/index.mdx — 친해지길 바라
    6. content/programs/what-you-want/index.mdx — 네가 진짜로 원하는 일이 뭐야
    7. content/leaders/{name}.mdx — 리더 6명 프로필 (민석, 예원, 현중, 현실, 정화, 미주)
    8. content/programs/meet-now/rounds/2026-03-30.mdx — 1회차 아카이빙 템플릿
    9. types/index.ts — 타입 정의 (TimelineEvent, Program, Leader, Round 등)
    10. lib/content.ts — MDX 파싱 유틸리티 함수

    PDF에 없는 정보(리더 사진, 상세 자기소개 등)는 TODO 주석으로 표시.
    톤은 따뜻하고 친근한 커뮤니티 느낌 유지.
  ",
  run_in_background: true
)
```

**완료 조건:**
- ui-developer: 모든 페이지/컴포넌트 구현 + 빌드 성공
- content-architect: 모든 콘텐츠 파일 생성 + 타입 정의

### Phase 2.5: 통합 검증

Phase 2의 두 에이전트 결과를 통합:

1. 빌드 확인: `cd /Users/minseok/Desktop/workspace/impactdotcareer && npm run build`
2. 빌드 에러가 있으면:
   - 타입 불일치 → types/index.ts 수정
   - import 경로 오류 → 파일 경로 수정
   - MDX 파싱 에러 → content 파일 수정
3. `npm run dev`로 로컬 확인

### Phase 3: 외부 통합 (선택)

**실행 방식:** 순차 (사용자 확인 후)

이 Phase는 Slack Bot Token이 필요하므로 사용자에게 확인 후 진행:

```
Agent(
  name: "integrator",
  subagent_type: "integrator",
  prompt: "
    /Users/minseok/Desktop/workspace/impactdotcareer 프로젝트에
    Slack API 연동과 PWA 설정을 완성해줘.

    에이전트 정의(.claude/agents/integrator.md)를 참조하여:

    1. Slack API 연동:
       - app/api/slack/members/route.ts 구현
       - lib/slack.ts 클라이언트 구현
       - .env.local 템플릿 생성 (.env.example)
       - Slack 토큰 없을 때 mock 데이터 fallback

    2. People 페이지에 Slack 멤버 섹션 추가:
       - ISR로 1시간마다 갱신
       - 멤버 카드: 프로필 사진, 이름, 소개

    3. PWA 완성:
       - manifest.json 최종 설정
       - 메타 태그 추가
       - 아이콘 placeholder

    4. 빌드 검증:
       - npm run build 성공 확인
       - Vercel 배포 설정 (vercel.json)

    완료 후 빌드 성공 확인.
  ",
  run_in_background: false
)
```

**완료 조건:** 빌드 성공 + Vercel 배포 준비 완료

### Phase 4: 정리

1. 빌드 최종 확인: `npm run build`
2. 사용자에게 결과 요약:
   - 생성된 페이지 목록
   - 콘텐츠 파일 목록
   - TODO 항목 (리더 사진, Slack 토큰, 서브도메인 DNS 등)
   - 로컬 실행 방법: `npm run dev`
3. 다음 단계 안내:
   - Slack App 생성 및 토큰 발급
   - 리더 프로필 사진/자기소개 업데이트
   - 서브도메인 DNS CNAME 설정
   - Vercel 배포

## 데이터 흐름

```
PDF 문서 ──Read──→ [content-architect] → content/*.mdx, timeline.json, types/
                                              │
[scaffolder] → 프로젝트 골격 ──────────────────┤
                                              │
                          [ui-developer] → components/, app/pages ←── content/
                                              │
                          [integrator] → API routes, PWA, 배포 설정
                                              │
                                        npm run build ✅
```

## 에러 핸들링

| 상황 | 전략 |
|------|------|
| scaffolder 실패 | Node/npm 버전 확인 → 재시도 1회 → 실패 시 사용자에게 수동 설치 안내 |
| ui-developer 빌드 에러 | 에러 로그 분석 → 타입/import 수정 → 재빌드 |
| content-architect PDF 읽기 실패 | PDF 경로 확인 → 하드코딩 데이터로 fallback |
| Phase 2 통합 시 충돌 | types/index.ts 기준으로 양쪽 맞춤 |
| integrator Slack 토큰 없음 | mock 데이터로 개발 → 나중에 연결 |
| 최종 빌드 실패 | 에러 3개 이하면 직접 수정, 그 이상이면 사용자 확인 |

## 테스트 시나리오

### 정상 흐름
1. Phase 0: 빈 디렉토리 확인, Node 18+ 확인
2. Phase 1: create-next-app 성공, 폴더 구조 생성, 빌드 성공
3. Phase 2: UI 컴포넌트 + 콘텐츠 병렬 생성
4. Phase 2.5: 통합 빌드 성공, dev 서버 정상 구동
5. Phase 3: Slack mock 데이터로 API Route 동작, PWA manifest 적용
6. Phase 4: 최종 빌드 성공, TODO 목록 정리

### 에러 흐름
1. Phase 2에서 content-architect의 타입과 ui-developer의 타입이 불일치
2. Phase 2.5 빌드 실패
3. types/index.ts를 content-architect 기준으로 통일
4. ui-developer 컴포넌트의 props 수정
5. 재빌드 성공
6. Phase 3 정상 진행
