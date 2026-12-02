# 현주에듀랩 홈페이지

학교·교육기관·기업을 위한 안전·환경·AI 교육 브랜드 홈페이지다.

## 설치와 실행

프로젝트 폴더에서 실행한다. 버전 기준은 package-lock.json이다.

```bash
npm ci
npm run dev
```

개발 서버 주소는 http://localhost:3000 이다.

전체 검증은 린트, 프로덕션 빌드, 타입 검사를 순서대로 실행한다. 빌드 단계에서 Next.js의 타입 파일을 생성한 뒤 별도 타입 검사를 수행한다.

```bash
npm run verify
npm start
```

- 검증한 로컬 환경은 Windows, Node.js 24.21.0, npm 11.19.0이다.
- 기존 Vercel 프로젝트의 Node 설정은 26.x다. 운영 환경의 검증은 Vercel 빌드 결과를 별도로 확인한다.
- Next.js는 16.4.5, React는 19.3.1, Tailwind CSS는 4.3.4, TypeScript는 5.9.3으로 잠겨 있다.
- 의존성을 복구할 때는 잠금 파일 기반의 깨끗한 작업 폴더에서 npm ci를 사용한다. package.json의 범위만으로 설치한 버전은 잠금 파일과 다를 수 있다.
- OneDrive의 생성 파일 잠금이나 권한 오류가 발생하면 별도 검증 폴더에 추적 소스를 복사해 실행한다. 기존 .next 또는 node_modules의 불명확한 링크 대상을 삭제·이동하지 않는다.

## 공개 페이지와 보존 기준

| 주소 | 유지할 기능 |
|---|---|
| / | 현장 사진 2장, 강의 문의, 분야 앵커와 강사 소개·자료실 연결 |
| /about | 강사 소개에서 교육 프로그램 이동 |
| /education | 분야 4종과 기존 앵커, 문의 화면 연결 |
| /education/industrial-safety · /education/school-safety · /education/environment · /education/ai | 교육 목표·구성 예시·준비사항·FAQ·선택 과정이 연결된 의뢰 화면 |
| /digital | 서비스 3종과 문의 화면 연결 |
| /portfolio | 준비 사례와 관련 교육·자료실 연결 |
| /portfolio/website | 홈페이지 구축 과정·현재 범위·관련 페이지·목록 복귀 |
| /portfolio/teaching-materials | 교육자료 준비 과정·공개 범위·자료 소개·목록 복귀 |
| /insights | 이용 안내와 문의·자료 목록 연결 |
| /materials | 자료 2종 검색, 결과 건수·빈 결과·초기화 |
| /materials/carbon-neutrality | 상세 제목·학습 목표·활동 예시와 목록 복귀 |
| /materials/traffic-safety | 상세 제목·학습 목표·활동 예시와 목록 복귀 |
| /contact | 입력 형식 검증과 입력 확인용 상태 안내 |
| 존재하지 않는 주소 | HTTP 404와 홈·자료실 복귀 |

교육 목록의 industrial-safety, school-safety, environment, ai 앵커와 자료 slug 2개는 기존 링크 호환 기준이다.

## 기능 검수

| 항목 | 확인할 동작 |
|---|---|
| 모바일 메뉴 | Enter로 열기, Tab 탐색, Esc 닫기·버튼 포커스 복귀, 이탈·이동 시 닫기 |
| 공통 탐색 | 헤더·하단 메뉴의 동일 경로, 현재 페이지·상위 영역 표시, 바깥 터치·데스크톱 전환 시 메뉴 닫기 |
| 본문 바로가기 | 첫 Tab에서 링크 표시, Enter로 main에 포커스 |
| 반응형 | 320·360·390·768·1280px에서 가로 넘침과 콘텐츠 가림 확인 |
| 사진 | 대표·보조 사진 로딩, 대체텍스트, 문의 링크 |
| 자료 검색 | 한글·공백·문장부호·복수 키워드, 빈 결과, 초기화 후 포커스 |
| 자료 상세 | 검색 결과에서 이동, 직접 주소·새로고침·목록 복귀, 잘못된 slug의 404 |
| 문의 | 필수값·공백·이메일·확인 체크, 입력 수정 시 상태 초기화 |
| 문의 확인 | 형식 확인 결과를 표시하고 실제 접수 완료로 표시하지 않음. 확인 시 전송·저장 요청 없음 |

현재 문의는 브라우저 입력 확인용이며 실제 접수·알림·관리자·자료 원본 다운로드는 후속 개발 범위다.

## 고도화 1일차 검증 결과

2026년 11월 19일, 기준 커밋 a6fa7ca의 추적 소스에 이 문서와 verify 명령을 적용해 별도 신규 폴더에서 검증했다.

| 검사 | 결과 |
|---|---|
| npm ci | 새 폴더에서 성공, 주요 설치 버전과 잠금 파일 일치 |
| npm run verify | 린트·프로덕션 빌드·별도 타입 검사 통과 |
| 공개 페이지 10개·404·본문 바로가기·메뉴 | 320·360·390·768·1280px Chrome 검수 통과 |
| 문의 입력·확인·수정 | 360·390·768·1280px 검수 통과, 확인 시 네트워크 요청 없음 |
| 자료 검색·초기화·빈 결과 | 360·390·768·1280px 검수 통과 |
| 자료 상세·새로고침·목록 복귀·잘못된 slug | 360·390·768·1280px 검수 통과 |
| 사진 2장·가로 넘침·문의 이동 | 360·390·768·1280px 검수 통과 |

검증 폴더는 OneDrive 바깥의 별도 작업 폴더다. 기존 OneDrive 작업 폴더의 설치 버전 차이·파일 잠금이 해소됐다고 판단한 결과는 아니다. Safari·실제 모바일 기기·스크린리더 적합성은 이번 검수 범위 밖이다.

## 고도화 2일차 검증 결과

- 메뉴 목록을 app/site-links.ts에서 공통 관리하고 헤더와 하단에서 같은 경로를 사용한다.
- 헤더는 현재 페이지와 자료 상세의 상위 영역을 색상·밑줄·aria-current로 표시한다.
- 교육자료 메뉴는 교육자료실, 문의 메뉴는 강의 의뢰로 표기한다. 강의 의뢰는 강조 버튼으로 표시한다.
- 72rem 미만에서는 접이식 메뉴를 사용한다. 사진·카드 레이아웃의 기존 반응형 기준은 유지한다.
- 잠금 파일 기준 검증 환경에서 npm run verify를 통과했다.
- Chrome의 320·390·768·1024·1280px에서 헤더·하단 링크 7개, 상세 상위 메뉴 표시, 본문 바로가기, Tab·Esc·포커스 이탈·외부 클릭·화면 폭 전환을 확인했다.
- 모바일·데스크톱의 헤더와 하단 디자인을 캡처해 확인했다.

## 고도화 3일차 검증 결과

- 메인 제목을 안전·환경·AI 교육으로 명확히 하고 기존 브랜드 슬로건은 보조 문장으로 유지했다.
- 주요 CTA는 강의 의뢰, 보조 CTA는 교육 프로그램 보기로 나누고 강사 소개 링크를 별도로 배치했다.
- 강의 현장 사진 2장을 유지하며 모바일 사진 영역의 높이를 조정했다.
- 잠금 파일 기준 환경에서 npm run verify를 통과했다.
- 320·390·768·1024·1280px Chrome에서 사진 로딩, 의뢰·프로그램·소개 이동, 기존 학교안전 앵커와 #programs, 가로 넘침을 검수했다.
- 모바일·데스크톱 히어로 캡처를 확인했다.

## 고도화 4일차 검증 결과

- 홈의 교육 카드 4종에 기존 공통 데이터의 대상과 활동 예시를 표시했다.
- 강사 소개 링크와 교육 방식 3단계를 메인에 추가했다.
- 확인된 자료 준비·홈페이지 구축 사례를 메인에 표시하고 포트폴리오의 해당 앵커로 연결했다.
- 기관별 강의 실적·자격·정량 성과는 공개 근거를 확보한 뒤 반영할 항목이다.
- 잠금 파일 기준 환경에서 npm run verify를 통과했다.
- 320·390·768·1024·1280px Chrome에서 교육 분야 링크 4개, 강사 소개, 사례 앵커 2개, 기존 #programs와 자료실 이동·가로 넘침을 확인했다.
- 모바일·데스크톱의 새 영역을 캡처해 확인했다.

## 고도화 5일차 검증 결과

- 강사 소개 화면에 현장 사진, 전문 분야 4종, 교육 철학과 관련 자료·사례·의뢰 동선을 구성했다.
- 홈과 강사 소개의 교육 방식은 app/teaching-approach.ts를 함께 사용한다.
- 후속 제공 포트폴리오를 기준으로 성명·직무 경력 3개 구간·관련 자격 목록·디지털 학습 이력을 반영했다. 발급기관의 증빙을 별도로 검증한 결과는 아니다.
- 생년·나이·개인 주소·전화·이메일·자격번호는 제외했다. 원본 문서와 추출 페이지는 저장소·공개 경로에 포함하지 않는다.
- 프로필 보강 후 320·390·768·1024·1280px에서 경력·자격과 기존 동선, 개인정보 관련 문구·연락처 패턴의 부재를 확인했다.
- 잠금 파일 기준 환경에서 npm run verify를 통과했다.
- 320·390·768·1024·1280px Chrome에서 직접 주소·사진 로딩·분야 4종의 앵커·프로그램·문의·자료·사례 링크와 홈의 교육 방식 일치를 확인했다.
- 모바일·데스크톱 소개 화면을 캡처해 확인했다.

## 고도화 6일차 검증 결과

- 포트폴리오 목록에 사례별 대상·작업 결과·진행 상태를 표시하고 상세 화면 2개를 추가했다.
- app/portfolio/cases.ts의 공개 사례만 목록·상세·정적 경로 생성에 사용한다.
- 홈페이지 구축과 교육자료 준비 과정을 실제 강의 실적과 구분한다. 미확인 기관명·교육 성과·수강 인원은 추가하지 않았다.
- 상세에서 대상과 목표, 작업 내용, 현재 결과·제한, 관련 페이지를 확인할 수 있다. 문의의 미접수 상태와 자료 원본 미공개 상태를 유지한다.
- 기존 /portfolio#website, /portfolio#teaching-materials 앵커와 메인 진입 동선을 보존했다.
- npm run verify의 린트·프로덕션 빌드·타입 검사를 통과했다.
- Chrome 320·390·768·1024·1280px에서 목록→상세→관련 페이지·목록 복귀, 직접 주소·새로고침, 메타 제목·설명, 가로 넘침·브라우저 오류와 잘못된 사례 주소의 404를 확인했다.
- 모바일·PC 캡처를 검토했다. 실제 모바일 기기·Safari·스크린리더 검수는 미실시다.

## 고도화 7일차 검증 결과

- 교육 분야 4종의 상세 페이지를 추가하고 목록의 기존 앵커는 보존했다. 상세·메타·정적 경로는 app/programs.ts를 기준으로 생성한다.
- 상세에는 대상·학습 목표·교육 흐름 예시·참여 활동·준비사항·FAQ·관련 정보를 표시한다. 시간·차시·인원·비용·제공 자료는 미확정이므로 사전 협의로 안내한다.
- 상세의 의뢰 링크는 /contact?program=과정slug로 연결한다. 공개 과정 식별자만 URL에 사용하고 개인 입력값은 넣지 않는다.
- 문의 화면은 허용된 단일 과정 값만 관심 교육 분야에 반영한다. 알 수 없는 값·중복 값은 선택하지 않는다. 과정 변경 시 확인 상태를 초기화한다.
- 관심 교육 분야는 선택 항목이고 기존 필수 입력 검증을 유지한다. 실제 접수·전송·저장은 구현하지 않았다.
- 문의 화면은 검색 매개변수 검증을 위해 요청 시 서버 렌더링하며, 교육 상세 4개는 정적으로 생성한다. 신규 외부 서비스·환경변수는 필요하지 않다.
- npm run verify의 린트·프로덕션 빌드·타입 검사를 통과했다.
- Chrome 320·390·768·1024·1280px에서 상세 4개·직접 주소·새로고침·FAQ 키보드 조작·관련 링크·기존 메인 앵커·과정 자동 선택·잘못된 쿼리·404·가로 넘침과 브라우저 오류를 확인했다.
- 예시 입력 확인 시 문의 데이터 전송 요청·입력값의 URL 노출이 없고 실제 미접수 안내를 유지하는 것을 확인했다. Next.js의 페이지 사전 로딩 GET 요청은 문의 전송과 구분했다.
- 모바일·PC 캡처를 확인했다. 실제 모바일 기기·Safari·스크린리더 검수는 미실시다.

## 고도화 8일차 검증 결과

- 교육자료 검색에 분야 필터를 추가했다. 기존 NFKC·문장부호 정규화·공백 기준 복수 키워드 AND 검색을 보존한다.
- 검색어 q와 분야 category를 URL에 반영해 주소 공유·새로고침으로 복원한다. 입력은 현재 기록을 교체하고 분야 변경·초기화는 방문 기록에 추가해 뒤로가기·앞으로가기를 지원한다.
- 상세 링크와 목록 복귀 링크에 검색 조건을 전달한다. 기존 자료 slug·직접 주소와 404 동작은 유지한다.
- 검색어는 100자로 제한하고 중복 값은 무시한다. 분야는 허용 목록으로 검증한다. URL에 검색어가 남으므로 개인정보를 입력하지 않도록 안내한다.
- 상세에 대상·웹 소개 형식·원본 미제공 상태·이용 안내·관련 교육 상세 링크를 추가했다. 실제 파일 형식·검수일·이용 허락을 임의로 확정하지 않았고 원본 다운로드는 제공하지 않는다.
- 목록과 상세는 정적 생성하며 검색 조건은 Suspense 내부의 클라이언트 구성요소에서 처리한다. 신규 서비스·환경변수는 필요하지 않다.
- npm run verify의 린트·프로덕션 빌드·타입 검사를 통과했다.
- Chrome 320·390·768·1024·1280px에서 정규화·복수 검색·빈 결과·분야 결합·초기화 포커스·URL·이력·새로고침·상세 목록 복귀·잘못된 매개변수·관련 교육·404·가로 넘침·브라우저 오류를 확인했다.
- 상세 복귀 시 분야 값이 소실되는 결함을 수정하고 위 시나리오를 재검증했다. 모바일·PC 캡처를 확인했다. 실제 모바일 기기·Safari·스크린리더 검수는 미실시다.

## 고도화 9일차 검증 결과

- 디지털 서비스 3종에 대상·적용 예시·협의할 결과물·준비 정보·사전 확인 범위를 표시했다. 제공 범위와 결과물은 확정 약속이 아닌 협의 예시다.
- 목표·환경 확인→범위·조건 협의→예시 검토 후 적용의 절차와 개인정보·도구 비용·실제 접수 여부 FAQ를 추가했다.
- 서비스 정보는 app/digital/services.ts에서 관리한다. 서비스별 의뢰 링크의 공개 식별자만 /contact?service=에 전달한다.
- 문의 화면은 허용한 단일 서비스 값만 문의 유형에 반영한다. 알 수 없는 값·중복 값은 무시한다. 유효한 program과 service가 함께 있으면 기존 교육 과정 선택을 우선한다.
- 기존 문의의 필수 입력·수정 시 확인 상태 초기화·실제 미접수 안내를 유지한다. 신규 유료 도구·외부 연결·실제 자동 발송을 도입하지 않았다.
- npm run verify의 린트·프로덕션 빌드·타입 검사를 통과했다.
- Chrome 320·390·768·1024·1280px에서 카드 3개·절차 3단계·FAQ 키보드·관련 교육·사례 링크·서비스 유형 자동 선택·새로고침·잘못된 값·과정 우선순위·입력 미전송·확인 상태 초기화·가로 넘침·브라우저 오류를 확인했다.
- 모바일·PC 캡처를 확인했다. 실제 모바일 기기·Safari·스크린리더 검수는 미실시다.

## 고도화 10일차 검증 결과

- app/seo.ts에서 운영 기준 주소, 페이지별 canonical·Open Graph·Twitter 카드·검색 정책을 공통 관리한다. 공개 화면 16개의 제목·설명·공유 URL을 각 페이지에 맞게 생성한다.
- 검색어·분야·서비스 선택 쿼리는 canonical과 공유 URL에서 제외한다. 교육 상세 제목의 중복된 교육 표현을 정리했다.
- 사이트맵에는 공개 콘텐츠 15개만 포함한다. 입력 확인용 /contact는 noindex, follow로 표시하고 사이트맵에서 제외한다. 갱신일을 임의로 생성하지 않는다.
- VERCEL_ENV=production에서 검색을 허용한다. preview·development에서는 페이지 noindex, robots 전체 수집 제외, 빈 사이트맵을 생성한다. VERCEL_ENV가 없는 로컬 production 빌드는 운영 정책을 사용한다. 환경변수·외부 서비스 설정은 변경하지 않았다.
- 검색 정책은 접근 권한 통제가 아니다. 비공개 데이터·인증·관리자 기능은 이번 작업 범위에 포함하지 않는다.
- 공유 이미지는 기존 교육 현장 JPG를 사용하고 실제 크기를 명시한다. 기존 브랜드 도형의 SVG 아이콘과 이름·URL·언어만 포함한 WebSite 구조화 데이터를 추가했다. 개인정보·미확인 실적은 추가하지 않았다.
- npm run verify의 린트·프로덕션 빌드·타입 검사를 통과했다.
- Chrome 390·1280px에서 16개 페이지의 HTTP 200·고유 제목·canonical·공유 정보·JSON-LD·가로 넘침·브라우저 오류를 확인했다. 검색·문의 쿼리의 canonical, 서비스 선택 보존과 404의 noindex·canonical 부재도 확인했다.
- 운영·Preview·개발 정책 분기를 격리 환경에서 검사했다. 로컬 production 서버의 사이트맵 15개 URL·robots, 공유 수집기 User-Agent 응답의 OG HTML, 공유 이미지·아이콘 HTTP 응답을 검증했다.
- 실제 검색엔진 색인·순위, 카카오 등 플랫폼의 미리보기 캐시 반영, Search Console 소유권 등록은 이번 검증에 포함하지 않는다.
- 구현 참조: [Next.js metadata](https://nextjs.org/docs/app/api-reference/functions/generate-metadata), [robots](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/robots), [sitemap](https://nextjs.org/docs/app/api-reference/file-conventions/metadata/sitemap).

## 운영 반영

- 작업 후 검증을 통과한 변경을 GitHub main에 푸시하고 연결된 Vercel 운영 배포의 커밋·READY·도메인 연결을 확인한다.
- 운영 주소는 https://hyunju-edulab.vercel.app/ 이다.
- 유료 서비스 신규 도입과 비용 증가는 별도로 승인받는다.
- 공개 콘텐츠와 개인정보 처리는 기획의 승인 조건을 따라 관리한다.

## 관련 문서

- [회원가입 2일 차 코드 검증 및 승인된 DB 적용 결과](MEMBERSHIP_DAY2.md)
- [회원가입 테이블 1일 차 점검 및 2일 차 작업](MEMBERSHIP_DAY1.md)
- [현재 사이트 분석](CURRENT_SITE_AUDIT.md)
- [벤치마킹](BENCHMARK_ANALYSIS.md)
- [개선 기획](WEBSITE_REDESIGN_PLAN.md)
- [단계별 작업계획](IMPLEMENTATION_ROADMAP.md)

## 메인 히어로 사진 전환

- 기존 학교안전·AI 실습 사진과 새 소화기 실습·학교 단체교육·건설업 안전교육·디지털 장비 실습 사진을 합쳐 6장을 app/hero-gallery.tsx에서 전환한다.
- 원본 비율을 보존하는 object-fit: contain을 사용한다. PC에서는 사진이 히어로 전체 너비를 차지하고 문구·조작은 그 위에 겹친다. 여백은 같은 사진의 흐림 배경으로 연결한다. 휴대폰에서는 전체 너비 사진을 먼저 표시한다. 카드 테두리와 좌우 분할은 제거했다. 사진 선택, 이전·다음, 방향키, 자동 전환·일시정지를 지원한다.
- 자동 전환 간격은 6.5초, 불투명도 전환은 1.1초다. 마우스·포커스·화면 영역과 탭 표시 상태에 따라 전환을 멈춘다. 동작 줄이기 설정에서는 자동 전환과 전환 효과를 비활성화한다.
- 기존 테스트 37개·린트·프로덕션 빌드·타입 검사를 통과했다. Chrome 320·390·768·1280·1600px에서 사진 무대의 좌우 여백 0·화면 전체 너비·모바일 사진 우선 배치·사진 로딩·원본 비율·버튼·키보드·동작 줄이기·가로 넘침·기존 링크·전화번호 숨김을 검수하고 자동 전환과 일시정지를 확인했다. 실제 모바일 기기·Safari·스크린리더 검수는 미실시다.

## 공개 사진 얼굴 보호 (2026-11-28)

- 학생과 수강생의 식별 가능한 얼굴은 이미지 파일 자체에 흐림 처리했다. 강사와 교육 장면은 최대한 보존했다. CSS 배경 흐림과 얼굴 보호 처리는 별개다.
- 이미지 편집: 내장 imagegen 도구에 얼굴의 강한 흐림, 구도·의상·장비·강사 보존을 지시했다. 건설업 교육 사진은 출입문 옆 서 있는 수강생 얼굴도 추가 처리했다. 편집 결과를 검수하고 sharp로 JPEG 형식으로 저장했다.
- 공개 파일: public/images/school-safety-class-privacy-v1.jpg, ai-workshop-privacy-v1.jpg, hero-fire-safety-privacy-v1.jpg, hero-school-session-privacy-v1.jpg, hero-workplace-safety-privacy-v1.jpg, hero-media-practice-privacy-v1.jpg.
- 히어로·메인 소개·강사 소개·OG/Twitter는 새 파일명을 참조한다. 기존 school-safety-class.jpg와 ai-workshop.jpg도 동일한 처리본으로 교체해 이전 URL을 보호한다. 새 사진의 미처리 공개 사본은 제거했고 원본은 저장소와 공개 폴더 밖에 별도 보존했다.
- 최종 검증: npm run verify(37개 테스트·린트·운영 빌드·타입 검사) 통과. Chrome 320·390·768·1280·1600px에서 6장 로딩·전체 구도·새 이미지 경로·OG·가로 넘침·기존 링크·전화번호 숨김·키보드·동작 줄이기·자동 전환과 일시정지를 확인했다. 기존 2개 사진 URL과 새 처리본의 바이트 일치도 확인했다.

## 사진 보호 개선 1일차 (2026-11-30)

- 갤러리 23장 전수 점검: 새 처리본 18장, 기존 처리본 재사용 5장. 히어로·소개 대표·공유 이미지의 기존 처리본도 유지한다.
- 내장 imagegen으로 학생·수강생의 정면·옆얼굴 전체에 강한 국소 흐림을 적용하고, 강사·의상·장비·구도·텍스트를 최대한 보존하도록 지시했다. 포스터 내부의 작은 얼굴도 포함했다. 밀집 사진을 확대 검수해 손으로 가린 옆얼굴 2곳을 추가 보완했다. sharp는 JPEG 형식 변환과 검수용 축소 미리보기에만 사용했다.
- 원본 24개(미사용 중복 1개 포함)를 공개 폴더·저장소 밖에 백업하고 SHA-256 일치 확인 후 현재 소스에서 제거했다. 갤러리는 버전이 있는 공개 처리본만 참조한다.
- 이 작업은 현재 운영 소스와 새 배포를 대상으로 한다. 과거 Git 이력·과거 배포·외부 다운로드 사본의 삭제를 의미하지 않는다.

| 갤러리 항목 | 공개 처리본 | 방식 |
|---|---|---|
| fieldSafetyBriefing | /images/gallery-privacy-v1/field-safety-briefing.jpg | imagegen 얼굴 흐림 |
| schoolWorkshop | /images/gallery-privacy-v1/school-workshop.jpg | imagegen 얼굴 흐림 |
| workplaceSafetyLecture | /images/gallery-privacy-v1/workplace-safety-lecture.jpg | imagegen 얼굴 흐림 |
| instructorProfile | /images/gallery-privacy-v1/instructor-profile.jpg | imagegen 얼굴 흐림 |
| classroomScienceSafety | /images/school-safety-class-privacy-v1.jpg | 기존 검수본 재사용 |
| classroomDisasterLesson | /images/gallery-privacy-v1/classroom-disaster-lesson.jpg | imagegen 얼굴 흐림 |
| kindergartenTrafficSafety | /images/gallery-privacy-v1/kindergarten-traffic-safety.jpg | imagegen 얼굴 흐림 |
| workplaceSafetySession | /images/gallery-privacy-v1/workplace-safety-session.jpg | imagegen 얼굴 흐림 |
| kindergartenFirstAid | /images/gallery-privacy-v1/kindergarten-first-aid.jpg | imagegen 얼굴 흐림 |
| kindergartenEmergencyTraining | /images/gallery-privacy-v1/kindergarten-emergency-training.jpg | imagegen 얼굴 흐림 |
| kindergartenDisasterLesson | /images/gallery-privacy-v1/kindergarten-disaster-lesson.jpg | imagegen 얼굴 흐림 |
| kindergartenSafetyActivity | /images/gallery-privacy-v1/kindergarten-safety-activity.jpg | imagegen 얼굴 흐림 |
| kindergartenEvacuationLesson | /images/gallery-privacy-v1/kindergarten-evacuation-lesson.jpg | imagegen 얼굴 흐림 |
| fireEvacuationTraining | /images/gallery-privacy-v1/fire-evacuation-training.jpg | imagegen 얼굴 흐림 |
| studentSafetyLecture | /images/gallery-privacy-v1/student-safety-lecture.jpg | imagegen 얼굴 흐림 |
| disasterSafetyAssembly | /images/gallery-privacy-v1/disaster-safety-assembly.jpg | imagegen 얼굴 흐림 |
| campusSafetyWorkshop | /images/gallery-privacy-v1/campus-safety-workshop.jpg | imagegen 얼굴 흐림 |
| educationOperations | /images/hero-media-practice-privacy-v1.jpg | 기존 검수본 재사용 |
| constructionSafetyClass | /images/hero-workplace-safety-privacy-v1.jpg | 기존 검수본 재사용 |
| schoolSafetyAssembly | /images/hero-school-session-privacy-v1.jpg | 기존 검수본 재사용 |
| interactiveSafetyClass | /images/gallery-privacy-v1/interactive-safety-class.jpg | imagegen 얼굴 흐림 |
| fireSafetyQuiz | /images/gallery-privacy-v1/fire-safety-quiz.jpg | imagegen 얼굴 흐림 |
| fireExtinguisherPractice | /images/hero-fire-safety-privacy-v1.jpg | 기존 검수본 재사용 |

- 검증: npm run verify(테스트 37개·ESLint·운영 빌드·TypeScript) 통과. Chrome 320·390·768·1280px에서 갤러리 23장 디코딩, 처리본 경로, 출강 이력 필터, OG·문의 링크, 가로 넘침·브라우저 오류를 확인했다. 공개 이미지 응답의 바이트가 검수 파일과 일치함을 확인했다.

## 모바일 문의 동선 개선 2일차 (2026-11-30)

- 모바일은 소개 문구와 두 주요 링크를 사진보다 먼저 표시한다. 384px 미만은 두 줄 버튼, 그 이상은 나란히 배치한다. 소개 문구를 안전·환경·AI 교육으로 간결하게 정리하고 제목의 줄 구분에 공백을 명시했다.
- 모바일 사진 선택은 44px 터치 영역의 점 6개로 간소화했다. 각 사진의 접근성 이름·선택 상태·방향키·이전/다음·일시정지·동작 줄이기를 유지한다. PC의 전체 너비 사진과 제목형 선택 버튼은 유지한다.
- 사진 6장의 object-fit: contain과 전체 구도·개인정보 처리본을 보존했다. 갤러리 23장의 보호 경로도 회귀 확인했다.
- npm run verify(37개 테스트·린트·운영 빌드·타입 검사) 통과. Chrome 320×568·360×640·390×664·768×1024·1280×800·1600×1000에서 두 CTA의 첫 화면 표시, 사진 너비·원본 비율·선택·키보드·동작 줄이기·가로 넘침을 확인했다. 자동 전환·일시정지도 확인했다. 실제 모바일 기기·Safari 검수는 별도다.

## 강사 소개 정리 3일차 (2026-12-02)

- 주요 경력·출강 이력·관련 자격을 갤러리보다 먼저 배치하고 경력·출강·자격·현장 바로가기를 추가했다.
- 기존 얼굴 처리 사진 23장을 보존한다. 대표 8장을 우선 표시하고 추가 15장은 기본 HTML details/summary로 펼치고 접는다. JavaScript가 비활성화돼도 동작한다.
- 갤러리 전체 영역을 관찰해 추가 사진을 열었을 때도 기존 등장 효과가 작동하도록 범위를 조정했다. 동작 줄이기 설정을 유지한다.
- npm run verify(37개 테스트·ESLint·운영 빌드·TypeScript) 통과. Chrome 320·390·768·1280px에서 기본 8장/확장 23장, 모든 처리 이미지 디코딩, 정보 순서, 자격 7개·출강 필터, 바로가기·고유 ID·가로 넘침, Enter/Space 및 닫은 후 포커스 유지를 확인했다. JavaScript 비활성화와 일반 동작 설정의 추가 사진 등장, 2일차 모바일 문의 버튼도 회귀 검수했다.
- 390×1000px 초기 화면 조건에서 문서 높이 14,685→9,894px(약 33% 감소), 자격 제목 위치 11,722→3,879px, 갤러리 높이 7,871→3,012px로 확인했다. 실제 기기·Safari 및 방문자 성과 지표를 측정한 결과는 아니다.

## 교육 프로그램 선택 정보 보강 4일차 (2026-12-02)

- 프로그램 목록 4종에 공통 기준의 대상·핵심 주제·진행 방식·활동 예시를 표시하고 상단 상담 링크를 추가했다. 학교 대상 표기를 정리하고 기존 기업 출강 이력에 맞춰 AI 교육 대상에 기업 실무자를 포함했다.
- 상세 4개에 교육 대상·핵심 주제·진행 방식·공간 및 장비·시간 및 차시·참여 인원·제공 자료·비용의 8행 표를 추가했다. 구성은 예시이며 확정되지 않은 시간·인원·자료·비용은 협의 또는 조건 확인 후 안내로 표시한다. 가격·고정 시간·제공 파일을 임의 확정하지 않았다.
- 상담 전 대상·인원, 일정·장소·시간, 목적·주제, 공간·장비·자료 체크리스트를 추가했다. 예시 문의 폼을 안내하던 오래된 FAQ를 실제 이메일·전화 상담 방식으로 수정했다.
- npm run verify(37개 테스트·ESLint·운영 빌드·TypeScript) 통과. Chrome 320·390·768·1280px에서 목록 4개와 상세 표 4개·8행, 행 제목·협의 문구·가로 넘침·FAQ 키보드·canonical, 각 교육에서 선택 주제를 유지한 문의 이동을 확인했다.
- 잘못된 교육 주소의 404, JavaScript 비활성화 시 표 표시, 모바일 첫 화면 문의 버튼, 대표 8장/전체 23장의 얼굴 보호 사진 경로를 회귀 확인했다. 실제 기기·Safari 검수는 별도다.

## 대표 출강 사례 정리 5일차 (2026-12-02)

- 포트폴리오 상단에 학교안전·산업안전·기업 AI 대표 출강 카드 3개와 상세페이지를 추가했다. 기존 8개 분야 출강 이력·대상 필터 및 홈페이지·교육자료 제작 사례 2개를 유지한다.
- 공개된 기관명·대상·교육 주제를 사용한다. 사용자는 추가 자료 없이 현재 이력 기준으로 진행하도록 확인했다. 날짜·성과 수치·후기·개별 기관의 교안이나 실제 차시를 새로 만들지 않았다.
- 교육 상담용 구성은 ‘교육 구성 예시’로 표시하고, 과거 개별 차시 기록과 구분한다. 자료의 제공 범위는 사전 협의로 안내한다. 일반 현장 갤러리를 특정 기관의 증빙 사진으로 연결하지 않는다.
- 각 사례에서 관련 교육 프로그램, 선택 주제를 유지한 문의 화면, 전체 출강 이력·현장 갤러리로 이동할 수 있다. 신규 상세 3개를 정적 생성·고유 메타데이터·canonical·운영 사이트맵에 연결했다.
- npm run verify(37개 테스트·ESLint·운영 빌드·TypeScript) 통과. Chrome 320·390·768·1280px에서 대표 3개/제작 2개 카드, 8개 분야 필터, 신규 상세의 내용 구분·고유 제목·canonical·가로 넘침·브라우저 오류, 사례→프로그램/문의/목록 연결을 확인했다.
- 기존 제작 상세 2개, 잘못된 사례 주소의 404, JavaScript 비활성화 시 상세 표시, 모바일 히어로 첫 화면 버튼, 기본 8장/전체 23장 얼굴 보호 사진 경로를 회귀 검수했다. 실제 기기·Safari 검수 및 교육 성과 측정은 별도다.
