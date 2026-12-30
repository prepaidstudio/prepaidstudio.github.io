/* ============================================================
   app.js — config.js 의 설정을 페이지에 반영합니다.
   (바꿀 값은 config.js 에 있습니다. 이 파일은 그대로 두세요.)
   ============================================================ */
(function () {
  "use strict";

  var CFG = window.SITE_CONFIG || {};
  var DEFAULT_BRAND = "선불폰 스튜디오";
  var DEFAULT_SITE_URL = "https://prepaidstudio.github.io/";
  var DEFAULT_TITLE_TAIL = "선불폰 미납연체 개통 · 신불자 본인명의 셀프개통";

  function text(v) { return (v == null ? "" : String(v)).trim(); }
  function qsa(sel) { return Array.prototype.slice.call(document.querySelectorAll(sel)); }

  var brand = text(CFG.brandName) || DEFAULT_BRAND;

  var siteUrl = text(CFG.siteUrl) || (location.origin + location.pathname);
  if (siteUrl.charAt(siteUrl.length - 1) !== "/") siteUrl += "/";

  /* 하위 페이지(guide/, esim/)는 body 의 data-title-tail 로 제목 뒷부분을 정합니다. */
  var titleTail = text(document.body && document.body.getAttribute("data-title-tail")) || DEFAULT_TITLE_TAIL;
  var fullTitle = titleTail + " | " + brand;

  /* canonical 에 적힌 하위 경로(guide/, esim/ 등)는 그대로 두고 사이트 주소만 바꿔 끼웁니다. */
  var canonicalEl = document.querySelector('link[rel="canonical"]');
  var canonicalHref = canonicalEl ? text(canonicalEl.getAttribute("href")) : "";
  var pagePath = "";
  if (canonicalHref.indexOf(DEFAULT_SITE_URL) === 0) pagePath = canonicalHref.slice(DEFAULT_SITE_URL.length);
  else if (canonicalHref.indexOf(siteUrl) === 0) pagePath = canonicalHref.slice(siteUrl.length);
  var pageUrl = siteUrl + pagePath;

  /* ---------- 작은 안내 토스트 ---------- */
  var toastTimer = null;
  function showToast(msg) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.removeAttribute("hidden");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { el.setAttribute("hidden", ""); }, 2600);
  }

  /* ---------- 1) 브랜드명·제목·메타 태그 ---------- */
  function setMeta(selector, value) {
    var el = document.querySelector(selector);
    if (el) el.setAttribute("content", value);
  }

  function applyBrand() {
    qsa("[data-brand]").forEach(function (el) { el.textContent = brand; });
    document.title = fullTitle;

    setMeta('meta[property="og:site_name"]', brand);
    setMeta('meta[property="og:title"]', fullTitle);
    setMeta('meta[name="twitter:title"]', fullTitle);

    var canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", pageUrl);
    setMeta('meta[property="og:url"]', pageUrl);

    var ogImage = siteUrl + "assets/og-image.png";
    setMeta('meta[property="og:image"]', ogImage);
    setMeta('meta[name="twitter:image"]', ogImage);
  }

  /* ---------- 2) 구조화 데이터(JSON-LD)의 이름·주소 갱신 ---------- */
  function swap(node) {
    if (typeof node === "string") {
      if (node.indexOf(DEFAULT_SITE_URL) === 0) return siteUrl + node.slice(DEFAULT_SITE_URL.length);
      if (node === DEFAULT_BRAND) return brand;
      if (node.indexOf(DEFAULT_BRAND + " |") === 0) return brand + node.slice(DEFAULT_BRAND.length);
      return node;
    }
    if (Array.isArray(node)) return node.map(swap);
    if (node && typeof node === "object") {
      Object.keys(node).forEach(function (k) { node[k] = swap(node[k]); });
    }
    return node;
  }

  function applyStructuredData() {
    qsa('script[type="application/ld+json"]').forEach(function (el) {
      try {
        var data = JSON.parse(el.textContent);
        el.textContent = JSON.stringify(swap(data));
      } catch (e) { /* 형식이 깨졌으면 원본을 그대로 둡니다 */ }
    });
  }

  /* ---------- 3) 상담·개통 버튼 ---------- */
  function applyLinks() {
    var kakaoUrl = text(CFG.kakaoUrl);
    qsa("[data-kakao]").forEach(function (el) {
      if (kakaoUrl) {
        el.setAttribute("href", kakaoUrl);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      } else {
        el.setAttribute("href", "#");
        el.setAttribute("role", "button");
        el.addEventListener("click", function (e) {
          e.preventDefault();
          showToast("카카오톡 상담 채널을 준비 중입니다.");
        });
      }
    });

    var selfOpenUrl = text(CFG.selfOpenUrl);
    qsa("[data-self]").forEach(function (el) {
      if (selfOpenUrl) {
        el.setAttribute("href", selfOpenUrl);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
      } else {
        el.setAttribute("href", "#");
        el.addEventListener("click", function (e) {
          e.preventDefault();
          showToast("셀프개통 페이지를 준비 중입니다.");
        });
      }
    });

    var phone = text(CFG.phoneNumber).replace(/[^0-9+]/g, "");
    qsa("[data-call]").forEach(function (el) {
      if (phone) {
        el.setAttribute("href", "tel:" + phone);
      } else {
        el.setAttribute("hidden", "");
      }
    });

    var appGuideUrl = text(CFG.appGuideUrl);
    qsa("[data-app]").forEach(function (el) {
      if (appGuideUrl) {
        el.setAttribute("href", appGuideUrl);
        el.setAttribute("target", "_blank");
        el.setAttribute("rel", "noopener noreferrer");
        el.removeAttribute("hidden");
      } else {
        el.setAttribute("hidden", "");
      }
    });
  }

  /* ---------- 4) 유튜브 영상 섹션 ---------- */
  function applyVideo() {
    var videoSection = document.getElementById("video-section");
    if (!videoSection) return;

    var videoId = text(CFG.youtubeVideoId).replace(/[^A-Za-z0-9_-]/g, "");
    if (!videoId) {
      videoSection.setAttribute("hidden", "");
      return;
    }

    var box = videoSection.querySelector(".video-embed-card");
    if (box && !box.querySelector("iframe")) {
      var iframe = document.createElement("iframe");
      iframe.src = "https://www.youtube.com/embed/" + videoId;
      iframe.title = "선불폰 개통 방법 영상";
      iframe.setAttribute("frameborder", "0");
      iframe.setAttribute("allow", "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture");
      iframe.setAttribute("allowfullscreen", "");
      iframe.setAttribute("loading", "lazy");
      box.appendChild(iframe);
    }

    var ytLink = document.getElementById("video-link");
    if (ytLink) ytLink.setAttribute("href", "https://youtu.be/" + videoId);

    videoSection.removeAttribute("hidden");
  }

  /* ---------- 5) 앤텔레콤 인증 대리점 / 사전승낙서 섹션 ---------- */
  function applyApproval() {
    var link = document.getElementById("approval-link");
    if (!link) return;

    var approvalUrl = text(CFG.approvalUrl);
    var desc = document.getElementById("approval-desc");
    var guide = document.getElementById("approval-guide");

    if (approvalUrl) {
      link.setAttribute("href", approvalUrl);
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
      link.classList.add("is-link");
      if (desc) desc.textContent = "앤텔레콤 공식 승인 판매점 여부를 확인할 수 있습니다.";
      if (guide) {
        guide.textContent = "이미지를 클릭하면 사전승낙서 확인 페이지로 이동합니다.";
        guide.removeAttribute("hidden");
      }
    } else {
      link.removeAttribute("href");
      link.removeAttribute("target");
      link.removeAttribute("rel");
      link.classList.remove("is-link");
      if (desc) desc.textContent = "앤텔레콤 선불폰 인증 대리점입니다.";
      if (guide) guide.setAttribute("hidden", "");
    }
  }

  /* ---------- 6) 푸터 사업자 정보 (config.business) ---------- */
  function applyBusiness() {
    var box = document.getElementById("business-info");
    var heading = document.getElementById("footer-heading");
    if (!box) return;

    var b = CFG.business || {};
    var fields = [
      ["name", "상호명"],
      ["representative", "대표자"],
      ["address", "주소"],
      ["phone", "전화"],
      ["email", "이메일"]
    ];

    var count = 0;
    fields.forEach(function (pair) {
      var value = text(b[pair[0]]);
      if (!value) return;

      var p = document.createElement("p");
      var strong = document.createElement("strong");
      strong.textContent = pair[1];
      p.appendChild(strong);
      p.appendChild(document.createTextNode(" : " + value));
      box.appendChild(p);
      count += 1;
    });

    if (count > 0) {
      box.removeAttribute("hidden");
      if (heading) heading.textContent = "사업자등록정보";
    }
  }

  /* ---------- 7) GA4 버튼 클릭 이벤트 추적 ---------- */
  function trackEvent(name, params) {
    if (typeof window.gtag !== "function") return;
    window.gtag("event", name, params || {});
  }

  function trackPage() {
    var clean = pagePath.replace(/\/$/, "");
    return clean || "home";
  }

  function linkLocation(el) {
    if (el.closest && el.closest(".sticky-cta")) return "sticky";
    if (el.closest && el.closest(".red-card")) return "branch_card";
    if (el.closest && el.closest(".green-card")) return "method_card";
    return "body";
  }

  function bindClickTracking(el, eventName, extra) {
    el.addEventListener("click", function () {
      var params = {
        location: linkLocation(el),
        page: trackPage(),
        link_text: text(el.textContent).replace(/\s+/g, " ").slice(0, 60)
      };
      if (extra) {
        Object.keys(extra).forEach(function (k) { params[k] = extra[k]; });
      }
      trackEvent(eventName, params);
    });
  }

  function applyTracking() {
    /* data-kakao 중 '지점 안내받기' 버튼은 branch_guide_click 으로 따로 집계합니다. */
    qsa("[data-kakao]").forEach(function (el) {
      if (text(el.textContent).indexOf("지점") !== -1) {
        bindClickTracking(el, "branch_guide_click", { channel: "kakao" });
      } else {
        bindClickTracking(el, "kakao_click");
      }
    });

    qsa("[data-self]").forEach(function (el) {
      bindClickTracking(el, "self_open_click");
    });
  }

  applyBrand();
  applyStructuredData();
  applyLinks();
  applyVideo();
  applyApproval();
  applyBusiness();
  applyTracking();
})();
