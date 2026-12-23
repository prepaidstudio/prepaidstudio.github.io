# 선불폰 스튜디오 개통 안내 랜딩 페이지 (`ppstudio`)

미납·연체·정지 이력이 있어도 본인인증만 가능하면 선불폰을 개통하는 방법을 안내하는 정적 랜딩 페이지입니다.

- 주소: https://youme486.github.io/ppstudio/
- 개인 전화번호·이름·카톡 채널은 페이지에 넣지 않았습니다. (모두 `config.js`에서 이름별로 채워 넣는 구조)
- 상단 로고(`assets/logo.jpg`)는 유튜브 채널 '선불폰 스튜디오'(`@선불폰_스튜디오`, 영상 `_sekLwwUldo`)의 프로필 사진입니다.

## 파일 구성

| 파일 | 역할 |
|---|---|
| `index.html` | 메인 페이지 본체 (디자인·문구·구조화 데이터) |
| `guide/index.html` | `선불폰 개통방법` 키워드 전용 가이드 페이지 (`/ppstudio/guide/`) |
| `esim/index.html` | `선불폰 eSIM 개통` 키워드 전용 가이드 페이지 (`/ppstudio/esim/`) |
| `config.js` | ★ 브랜드명·연락처·링크 설정 — 새 이름으로 뿌릴 때 여기만 바꿈 |
| `app.js` | `config.js` 값을 화면·버튼·구조화 데이터에 반영 (하위 페이지는 `body[data-title-tail]`로 제목 뒷부분 지정) |
| `assets/` | 채널 로고(`logo.jpg`), 인증 마크(`nt-approval.jpg`), SNS 미리보기(`og-image.png`), 파비콘(`favicon.png`·`apple-touch-icon.png`) |
| `robots.txt` / `sitemap.xml` | 검색엔진·AI 크롤러(OAI-SearchBot, GPTBot, Google-Extended 등) 허용 + 사이트맵 |

## 새 이름으로 복사해 쓸 때

1. 저장소를 복사(Fork 또는 새 저장소에 이 폴더 그대로 업로드)합니다.
2. `config.js`의 값만 그 이름에 맞게 바꿉니다.
   - `brandName` : 사이트 이름 (상단·푸터·제목·구조화 데이터)
   - `siteUrl` : 새 사이트 주소 (끝에 `/`)
   - `kakaoUrl`, `phoneNumber` : 그 이름의 상담 채널·번호
   - `appGuideUrl`, `youtubeVideoId`, `approvalUrl`, `business` : 필요할 때만
   - 다른 브랜드로 바꿀 때는 `assets/logo.jpg`(상단 로고), `og-image.png`, `favicon.png`, `apple-touch-icon.png`도 새 로고로 바꿔 주세요.
3. 새 주소에 올린다면 아래 주소도 새 주소로 바꿉니다. (크롤러용)
   - `index.html` `<head>`의 `canonical`, `og:url`, `og:image`, `twitter:image`
   - `robots.txt`의 `Sitemap:`, `sitemap.xml`의 `<loc>`

비워 둔 값은 화면에 나오지 않습니다.

- `kakaoUrl` 비어 있음 → 상담 버튼을 누르면 "카카오톡 상담 채널을 준비 중입니다." 안내만 표시
- `appGuideUrl` 비어 있음 → '앱 개통' 버튼 숨김
- `youtubeVideoId` 비어 있음 → 영상 섹션 숨김
- `approvalUrl` 비어 있음 → 인증 마크 이미지에 링크 없음
- `business` 비어 있음 → 푸터에 사업자 정보 표시 안 함

> 참고: 온라인 판매 페이지는 전자상거래법에 따라 사업자 정보(상호·대표자·주소·연락처 등) 표시 의무가 있을 수 있습니다.
> 각 이름에 해당하는 실제 사업자 정보가 있으면 `config.js`의 `business`에 넣어 주세요.
