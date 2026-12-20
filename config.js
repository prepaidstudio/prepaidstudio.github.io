/* ============================================================
   사이트 설정 (config.js)
   ------------------------------------------------------------
   새 이름으로 페이지를 복사해 뿌릴 때는 이 파일의 값만 바꾸면 됩니다.
   index.html 은 건드리지 않아도 상단 브랜드명·제목·버튼·푸터가 함께 바뀝니다.

   · brandName      : 화면 맨 위·푸터·검색 제목에 쓰이는 사이트 이름
                      (아무 이름이나 넣으세요. 예: "팔도선불폰")
   · siteUrl        : 이 페이지가 올라가 있는 주소 (끝에 / 포함).
                      다른 도메인·저장소에 올리면 그 주소로 바꾸세요.
   · kakaoUrl       : 카카오톡 상담 채널 주소.
                      비워 두면 상담 버튼을 누를 때 "준비 중" 안내만 뜹니다.
                      (예: "https://pf.kakao.com/_abcdef")
   · phoneNumber    : 대표 전화번호 (숫자만. 예: "01012345678").
                      비워 두면 전화 걸기 링크(tel:)가 만들어지지 않습니다.
   · selfOpenUrl    : 셀프개통 홈페이지 주소 (앤텔레콤 공식)
   · appGuideUrl    : '앱 개통' 버튼에 연결할 안내 글 주소.
                      비워 두면 '앱 개통' 버튼이 숨겨집니다.
   · youtubeVideoId : '처음이라 어려우신가요?' 영상의 유튜브 ID
                      (예: youtu.be/abcdefghijk → "abcdefghijk").
                      비워 두면 영상 섹션이 숨겨집니다.
   · approvalUrl    : 사전승낙서 확인 페이지 주소.
                      비워 두면 인증 마크 이미지에 링크가 걸리지 않습니다.
   · business       : 푸터에 표시할 사업자 정보. 값이 있는 항목만 표시됩니다.
   ============================================================ */

window.SITE_CONFIG = {
  brandName: "선불폰 스튜디오",
  siteUrl: "https://youme486.github.io/ppstudio/",

  kakaoUrl: "https://open.kakao.com/o/s1f8nohf",
  phoneNumber: "",

  selfOpenUrl: "https://www.n-telecom.co.kr/ume/view/open/selfopen_explain.aspx",
  appGuideUrl: "",
  youtubeVideoId: "",
  approvalUrl: "",

  business: {
    name: "",
    representative: "",
    address: "",
    phone: "",
    email: ""
  }
};
