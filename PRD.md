# 부산 축제 정보 웹사이트 PRD (Product Requirements Document)

## 1. 프로젝트 개요
본 프로젝트는 공공데이터포털에서 제공하는 '부산 축제 정보' API를 활용하여 사용자에게 부산 지역의 다양한 축제 정보를 제공하는 반응형 웹사이트를 구축하는 것을 목표로 합니다. Next.js 프레임워크와 Tailwind CSS를 활용하여 빠르고 모던한 UI를 구현하며, Vercel을 통해 자동화된 배포 파이프라인을 구축합니다.

## 2. 기술 스택
- **프론트엔드 프레임워크:** Next.js (App Router 권장, React 18+)
- **스타일링:** Tailwind CSS
- **언어:** TypeScript (안정성과 유지보수성 향상)
- **데이터 패칭:** SWR 또는 React Query (또는 Next.js 내장 Fetch API)
- **배포 플랫폼:** Vercel
- **지도 연동 (선택):** Kakao Maps API 또는 Naver Maps API (축제 위치 표시용)

## 3. 핵심 기능 요구사항 (Core Features)

### 3.1. 축제 목록 조회 (리스트 페이지)
- **데이터 소스:** `getFestivalKr` API 연동
- **카드 뷰 UI:** 각 축제를 카드 형태로 제공
  - 썸네일 이미지 (`MAIN_IMG_THUMB`)
  - 축제명 (`MAIN_TITLE` 또는 `TITLE`)
  - 개최 구/군 (`GUGUN_NM`)
  - 축제 기간 (`USAGE_DAY_WEEK_AND_TIME`)
- **페이지네이션 / 무한 스크롤:** API의 `pageNo`, `numOfRows` 파라미터를 활용한 데이터 로딩 처리
- **필터 및 검색 (추가 기능):** 구/군(`GUGUN_NM`) 단위 필터링 및 축제명 검색

### 3.2. 축제 상세 조회 (상세 페이지)
- **상세 정보 표시:**
  - 고해상도 메인 이미지 (`MAIN_IMG_NORMAL`)
  - 축제명 및 서브 타이틀 (`TITLE`, `SUBTITLE`)
  - 상세 설명 (`ITEMCNTNTS`)
  - 장소 및 주소 (`MAIN_PLACE`, `ADDR1`)
  - 이용 요금 (`USAGE_AMOUNT`)
  - 연락처 (`CNTCT_TEL`) 및 홈페이지 링크 (`HOMEPAGE_URL`)
  - 교통 정보 (`TRFC_INFO`)
  - 편의 시설 정보 (`MIDDLE_SIZE_RM1` - 장애인 접근성 등)
- **위치 정보 제공:** `LAT`, `LNG` 좌표 데이터를 활용하여 지도에 축제 위치 마커 표시

### 3.3. UI/UX 요구사항
- **반응형 웹 디자인:** 모바일, 태블릿, 데스크톱 환경에 최적화된 레이아웃 (Tailwind CSS 활용)
- **모던하고 시각적으로 뛰어난 디자인:** 매력적인 UI, 부드러운 애니메이션 (Hover 효과, 페이지 전환 등) 및 직관적인 네비게이션 제공
- **로딩 및 에러 상태 처리:** 데이터 페칭 중 스켈레톤 UI 제공, API 장애 시 친절한 에러 메시지 표시

## 4. API 연동 명세
- **Endpoint:** `https://apis.data.go.kr/6260000/FestivalService/getFestivalKr`
- **Method:** `GET`
- **Parameters:**
  - `serviceKey`: 인증키
  - `pageNo`: 페이지 번호 (기본 1)
  - `numOfRows`: 한 페이지 결과 수 (기본 100)
  - `resultType`: `json` 고정
- **응답 데이터 주요 필드 매핑:**
  - `UC_SEQ`: 고유 ID (Key로 사용 및 라우팅 파라미터)
  - `TITLE` / `MAIN_TITLE`: 제목
  - `GUGUN_NM`: 지역구
  - `MAIN_IMG_NORMAL` / `MAIN_IMG_THUMB`: 이미지
  - `ITEMCNTNTS`: 축제 상세 내용
  - `LAT`, `LNG`: 위경도 좌표

## 5. 배포 전략 (Vercel)
- **GitHub 저장소 연동:** Main 브랜치에 푸시(Push)될 때마다 Vercel에서 자동으로 빌드 및 배포되도록 CI/CD 구성.
- **환경 변수 관리:** Vercel의 Environment Variables 설정에서 공공데이터 API의 `serviceKey`를 안전하게 관리 (`NEXT_PUBLIC_API_KEY` 등).

## 6. 개발 단계 및 마일스톤

- **Phase 1: 기획 및 환경 설정**
  - PRD 작성 완료
  - Next.js + Tailwind CSS + TypeScript 프로젝트 초기 세팅
  - GitHub 레포지토리 생성 및 Vercel 연동
- **Phase 2: UI 컴포넌트 개발 및 API 연동**
  - API 호출 로직 및 타입 정의
  - 메인 페이지(축제 리스트) 카드 컴포넌트 개발
  - 스켈레톤 UI 및 반응형 레이아웃 적용
- **Phase 3: 상세 페이지 및 부가 기능 개발**
  - 동적 라우팅을 이용한 상세 페이지 구현 (`/festival/[id]`)
  - 지도 컴포넌트 추가
  - 지역 필터링 및 검색 기능 추가
- **Phase 4: QA 및 최적화**
  - 모바일 기기 호환성 테스트
  - SEO 최적화 (Meta 태그, Open Graph 등)
  - Vercel 프로덕션 배포 및 성능 점검

## 7. 향후 개선 사항 (고도화)
- 다국어 지원 (API에 포함된 정보 활용 가능성)
- 사용자 즐겨찾기(찜하기) 기능 (Local Storage 활용)
- 축제 캘린더 뷰 제공
