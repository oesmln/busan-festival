# 부산 축제 정보 웹사이트 구현 계획서

PRD를 바탕으로 Next.js와 Tailwind CSS를 사용하여 부산 축제 정보 웹사이트를 구축하기 위한 상세 구현 계획입니다.

## User Review Required

> [!IMPORTANT]
> 본 구현 계획서를 검토하시고, 피드백을 주시거나 승인해주시면 개발(프로젝트 초기화 및 코드 작성)을 시작합니다.
> 추가하거나 변경하고 싶은 기능(예: 지도 API 종류, 특별히 원하는 테마 색상 등)이 있다면 자유롭게 말씀해 주세요.

## Open Questions

> [!TIP]
> 1. Next.js 프로젝트 생성 시 현재 폴더(`/Users/kimminseo/busan-festival`)에 바로 생성할 계획입니다. 혹시 `client`나 `web` 같은 별도의 하위 폴더에 생성하기를 원하시나요?
> 2. 축제 상세 페이지에서 위치를 보여줄 때 카카오 맵(Kakao Maps)을 연동하는 것을 기본으로 계획했습니다. 만약 다른 지도를 원하시면 말씀해 주세요.

---

## Proposed Changes

프로젝트 구성 및 코드 작성은 다음 순서로 진행됩니다.

### 1. 프로젝트 환경 설정 및 초기화
Next.js 최신 버전을 기반으로 프로젝트를 초기화하고 기본 구성을 설정합니다.

#### [NEW] `/Users/kimminseo/busan-festival/package.json` 등 Next.js 기본 파일
- `npx create-next-app@latest . --typescript --tailwind --eslint --app --src-dir --import-alias "@/*"` 명령어를 사용하여 프로젝트를 세팅합니다.
- Vercel 배포를 위한 기본 설정과 함께 `lucide-react` (아이콘), `swr` (데이터 패칭) 등의 필수 라이브러리를 추가로 설치합니다.

#### [NEW] `/Users/kimminseo/busan-festival/.env.local`
- 공공데이터포털 API Key (`NEXT_PUBLIC_API_KEY`)를 환경 변수로 분리하여 설정합니다.

---

### 2. API 라우트 구성 (BFF 연동)
클라이언트에서 직접 공공데이터 API를 호출하면 CORS 문제가 발생하거나 API Key가 노출될 수 있으므로, Next.js의 Route Handlers를 활용하여 내부 API를 구축합니다.

#### [NEW] `src/app/api/festivals/route.ts`
- 공공데이터포털 API로 요청을 보내어 축제 목록 데이터를 가져오고 포맷팅하여 클라이언트로 전달하는 역할을 합니다.

---

### 3. 공통 UI 컴포넌트 개발
웹사이트 전반에서 재사용할 컴포넌트를 설계합니다.

#### [NEW] `src/components/layout/Header.tsx`
- 서비스 로고 및 네비게이션 바 구현.
#### [NEW] `src/components/layout/Footer.tsx`
- 저작권 정보 및 공공데이터 활용 출처 표기.
#### [NEW] `src/components/ui/FestivalCard.tsx`
- 축제 목록 페이지에서 각각의 축제를 보여주는 썸네일 카드 형태의 UI. (축제명, 기간, 장소 표기)

---

### 4. 페이지 뷰 개발 (Pages)
실제 사용자에게 보여지는 화면을 구성합니다.

#### [MODIFY] `src/app/layout.tsx`
- 전역 폰트, 공통 Header 및 Footer 적용. 전역 스타일링 및 SEO를 위한 메타데이터 설정.
#### [MODIFY] `src/app/page.tsx`
- 메인 페이지. `FestivalCard`들을 그리드 레이아웃으로 배치하여 목록을 렌더링.
- 로딩 상태일 때 보여줄 스켈레톤 UI (`src/components/ui/SkeletonCard.tsx`) 구현.
#### [NEW] `src/app/festival/[id]/page.tsx`
- 특정 축제를 클릭했을 때 진입하는 상세 페이지.
- 고해상도 이미지, 요금, 장소 상세 설명, 교통 정보 등을 랜딩 페이지 형태로 화려하게 구성.

---

### 5. 스타일링 및 동적 UI 적용 (Tailwind CSS)
- **Use Rich Aesthetics**: Tailwind CSS를 적극 활용하여, Glassmorphism(반투명), 그라데이션, 부드러운 Hover 애니메이션 등을 적용하여 시각적으로 훌륭한 디자인(Wow 효과)을 제공합니다.
- **반응형**: `sm`, `md`, `lg` 브레이크포인트를 활용해 모바일과 데스크톱 모두에서 완벽한 레이아웃 제공.

---

## Verification Plan

기능 개발 완료 후 다음의 방법으로 정상 작동 여부를 검증합니다.

### Automated Tests
- TypeScript 컴파일 검증: `npm run type-check` (또는 `tsc --noEmit`)
- Linter 및 포매터 확인: `npm run lint`

### Manual Verification
1. **로컬 서버 실행**: `npm run dev`를 통해 로컬에서 웹사이트 띄우기
2. **목록 노출 확인**: 메인 페이지 진입 시 부산 축제 정보 API에서 가져온 리스트가 정상적으로 그리드 형태로 나오는지 확인
3. **상세 페이지 이동**: 축제 카드를 클릭하여 정상적으로 `[id]` 기반 라우팅이 수행되는지, 상세 정보가 잘 표기되는지 확인
4. **반응형 체크**: 크롬 개발자 도구를 통해 기기별 화면 크기 테스트
5. **디자인 검수**: 요구사항에 맞는 미려한 디자인(Wow factor)이 반영되었는지 최종 확인
