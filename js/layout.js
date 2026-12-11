/**
 * 모든 페이지 공통 틀: 본문 바로가기 · 머리글(메뉴) · 바닥글 · 휴대폰 하단 고정 메뉴
 *
 * 메뉴 항목은 data/site.js, 회사 정보는 data/company.js 에서 고칩니다.
 * 이 파일 하나만 고치면 모든 페이지의 머리글·바닥글이 함께 바뀝니다.
 *
 * 각 HTML 파일의 <body> 에 아래 값을 적어 둡니다.
 *   data-root  사이트 맨 위 폴더까지의 경로 (맨 위 폴더의 파일은 "", products·cases 폴더 안은 "../")
 *   data-nav   현재 메뉴 표시용 (home / products / cases / process / about / compare)
 *   data-bar   (선택) 하단 고정 메뉴 종류. "product" 이면 제품 상세용 [공유][옵션 선택][전화 상담]
 */
(function () {
  "use strict";
  var GD = window.GD;

  /** when 조건 (data/site.js 설명 참고) — 내용이 없는 메뉴는 숨깁니다 */
  function visible(item) {
    if (!item.when) return true;
    if (item.when === "realCases") return GD.realCases().length > 0;
    if (item.when === "workshop") return (GD.workshopPhotos || []).length > 0;
    return true;
  }
  function items(list) {
    return (list || []).filter(visible);
  }

  function headerHtml(current) {
    var c = GD.company;
    var groups = items(GD.nav.main);

    var desktop = GD.join(groups, function (g, gi) {
      var active = g.key && g.key === current;
      if (!g.children) {
        return (
          '<li class="nav__item"><a class="nav__top' + (active ? " is-active" : "") + '" href="' + GD.esc(GD.url(g.href)) + '"' +
          (active ? ' aria-current="page"' : "") + ">" + GD.esc(g.label) + "</a></li>"
        );
      }
      var id = "nav-sub-" + gi;
      return (
        '<li class="nav__item nav__item--sub">' +
        '<button type="button" class="nav__top' + (active ? " is-active" : "") + '" aria-expanded="false" aria-controls="' + id + '">' +
        GD.esc(g.label) + GD.icon("plus", "nav__caret") + "</button>" +
        '<ul class="nav__sub" id="' + id + '">' +
        GD.join(items(g.children), function (ch) {
          return '<li><a href="' + GD.esc(GD.url(ch.href)) + '">' + GD.esc(ch.label) + "</a></li>";
        }) +
        "</ul></li>"
      );
    });

    // 휴대폰 전체 메뉴: 한 번 열면 모든 메뉴가 바로 보이도록 (단계 없이 제목 + 목록)
    var mobile = GD.join(groups, function (g) {
      if (!g.children) {
        return '<li class="mnav__group"><a class="mnav__head mnav__head--link" href="' + GD.esc(GD.url(g.href)) + '">' + GD.esc(g.label) + "</a></li>";
      }
      return (
        '<li class="mnav__group"><p class="mnav__head">' + GD.esc(g.label) + '</p><ul class="mnav__list">' +
        GD.join(items(g.children), function (ch) {
          return '<li><a class="mnav__link" href="' + GD.esc(GD.url(ch.href)) + '">' + GD.esc(ch.label) + "</a></li>";
        }) +
        "</ul></li>"
      );
    });

    return (
      '<header class="header">' +
      '<div class="container header__inner">' +
      '<a class="header__home" href="' + GD.url("index.html") + '" aria-label="' + GD.esc(c.shortName) + ' 홈으로">' +
      GD.logoLockup() + "</a>" +
      '<nav class="nav" aria-label="주요 메뉴"><ul class="nav__list">' + desktop + "</ul></nav>" +
      '<div class="header__end">' +
      '<a class="header__phone" href="' + GD.telHref(c.phone.main) + '"><span class="header__phone-label">대표전화</span>' +
      '<span class="header__phone-num">' + GD.esc(c.phone.main) + "</span></a>" +
      '<a class="btn btn--primary header__consult" href="' + GD.esc(GD.url(GD.nav.consult.href)) + '">' + GD.esc(GD.nav.consult.label) + "</a>" +
      '<button type="button" class="header__menu-btn" aria-expanded="false" aria-controls="mobile-menu">' +
      '<span data-menu-label>메뉴</span><span data-menu-icon>' + GD.icon("menu", "icon--sm") + "</span></button>" +
      "</div></div>" +
      '<div class="mobile-menu__backdrop" hidden></div>' +
      '<div class="mobile-menu" id="mobile-menu" hidden>' +
      '<nav class="container mobile-menu__inner" aria-label="전체 메뉴">' +
      '<a class="mnav__home" href="' + GD.url("index.html") + '">홈</a>' +
      '<ul class="mnav">' + mobile + "</ul>" +
      GD.callButton("전화 상담 " + c.phone.main, "btn--block mt-6") +
      "</nav></div>" +
      "</header>"
    );
  }

  function footerHtml() {
    var c = GD.company;
    var links = GD.join(items(GD.nav.footer), function (item) {
      return '<li><a href="' + GD.esc(GD.url(item.href)) + '">' + GD.esc(item.label) + "</a></li>";
    });
    var bizLine = "상호 " + GD.esc(c.name);
    if (c.representative) bizLine += " · 대표 " + GD.esc(c.representative);
    if (c.businessRegistrationNumber) bizLine += " · 사업자등록번호 " + GD.esc(c.businessRegistrationNumber);
    return (
      '<footer class="footer on-dark"><div class="container footer__inner">' +
      '<div class="footer__grid">' +
      "<div>" + GD.logoLockup(true) +
      '<p class="footer__slogan">' + GD.esc((GD.brand && GD.brand.slogan) || "") + "</p>" +
      '<p class="footer__tagline">' + GD.esc(c.tagline) + " 제작·설치</p></div>" +
      '<div><h2 class="footer__title">연락처</h2><dl class="footer__contact">' +
      '<div><dt>대표전화</dt><dd><a class="footer__strong" href="' + GD.telHref(c.phone.main) + '">' + GD.esc(c.phone.main) + "</a></dd></div>" +
      '<div><dt>휴대전화</dt><dd><a href="' + GD.telHref(c.phone.mobile) + '">' + GD.esc(c.phone.mobile) + "</a></dd></div>" +
      "<div><dt>주소</dt><dd>" + GD.esc(c.address) + "</dd></div>" +
      "</dl></div>" +
      '<nav aria-label="하단 메뉴"><h2 class="footer__title">바로가기</h2><ul class="footer__links">' + links + "</ul></nav>" +
      "</div>" +
      '<div class="footer__legal">' +
      "<p>" + bizLine + "</p>" +
      "<p>‘AI 재현 이미지’는 실제 제품을 참고해 만든 이미지이며, ‘디자인 예시’는 실제 제품·시공 사진이 아닙니다.</p>" +
      "<p>제품 사양과 가격은 상담 시점과 현장 여건에 따라 달라질 수 있습니다.</p>" +
      '<p class="pt-2">© ' + new Date().getFullYear() + " " + GD.esc(c.name) + "</p>" +
      "</div></div></footer>"
    );
  }

  /** 휴대폰 하단 고정 메뉴. 제품 상세는 실제로 쓸 수 있는 기능만 보여 줍니다. */
  function actionBarHtml(kind) {
    var call =
      '<li><a class="action-bar__btn action-bar__btn--call" href="' + GD.telHref(GD.company.phone.main) + '">' +
      GD.icon("phone", "icon--sm") + "전화 상담</a></li>";
    if (kind === "product") {
      return (
        '<nav class="action-bar" aria-label="빠른 메뉴"><ul>' +
        '<li><button type="button" class="action-bar__btn" data-share>공유</button></li>' +
        '<li><a class="action-bar__btn" href="#estimate" data-bar-estimate>옵션 선택</a></li>' +
        call + "</ul></nav>"
      );
    }
    return (
      '<nav class="action-bar" aria-label="빠른 메뉴"><ul>' +
      '<li><a class="action-bar__btn" href="' + GD.url("products.html") + '">제품 보기</a></li>' +
      '<li><a class="action-bar__btn" href="' + GD.url("about.html#location") + '">오시는 길</a></li>' +
      call + "</ul></nav>"
    );
  }

  /** PC 펼침 메뉴: 마우스를 올리거나 누르거나, 키보드(Enter·Space·Esc·Tab)로 열고 닫기 */
  function bindDropdowns() {
    var tops = document.querySelectorAll(".nav__item--sub > .nav__top");
    function closeAll(except) {
      tops.forEach(function (b) {
        if (b !== except) {
          b.setAttribute("aria-expanded", "false");
          b.parentNode.classList.remove("is-open");
        }
      });
    }
    tops.forEach(function (btn) {
      var li = btn.parentNode;
      btn.addEventListener("click", function () {
        var open = btn.getAttribute("aria-expanded") !== "true";
        closeAll(btn);
        btn.setAttribute("aria-expanded", String(open));
        li.classList.toggle("is-open", open);
      });
      li.addEventListener("mouseenter", function () {
        if (!window.matchMedia("(hover: hover)").matches) return;
        closeAll(btn);
        btn.setAttribute("aria-expanded", "true");
        li.classList.add("is-open");
      });
      li.addEventListener("mouseleave", function () {
        if (!window.matchMedia("(hover: hover)").matches) return;
        btn.setAttribute("aria-expanded", "false");
        li.classList.remove("is-open");
      });
      li.addEventListener("focusout", function (e) {
        if (!li.contains(e.relatedTarget)) {
          btn.setAttribute("aria-expanded", "false");
          li.classList.remove("is-open");
        }
      });
      li.addEventListener("keydown", function (e) {
        if (e.key === "Escape" && li.classList.contains("is-open")) {
          btn.setAttribute("aria-expanded", "false");
          li.classList.remove("is-open");
          btn.focus();
        }
      });
    });
    document.addEventListener("click", function (e) {
      if (!e.target.closest || !e.target.closest(".nav__item--sub")) closeAll(null);
    });
  }

  function bindMobileMenu() {
    var btn = document.querySelector(".header__menu-btn");
    var panel = document.getElementById("mobile-menu");
    var backdrop = document.querySelector(".mobile-menu__backdrop");
    if (!btn || !panel) return;
    var label = btn.querySelector("[data-menu-label]");
    var iconWrap = btn.querySelector("[data-menu-icon]");
    var open = false;

    function set(next, returnFocus) {
      open = next;
      btn.setAttribute("aria-expanded", String(open));
      panel.hidden = !open;
      backdrop.hidden = !open;
      label.textContent = open ? "닫기" : "메뉴";
      iconWrap.innerHTML = GD.icon(open ? "close" : "menu", "icon--sm");
      document.body.classList.toggle("no-scroll", open);
      if (open) {
        var first = panel.querySelector("a");
        if (first) first.focus();
      } else if (returnFocus) {
        btn.focus();
      }
    }

    btn.addEventListener("click", function () {
      set(!open, false);
    });
    backdrop.addEventListener("click", function () {
      set(false, false);
    });
    // 같은 페이지 안의 위치(#)로 이동하는 메뉴를 누르면 메뉴를 닫습니다
    panel.addEventListener("click", function (e) {
      if (e.target.closest && e.target.closest("a")) set(false, false);
    });
    document.addEventListener("keydown", function (e) {
      if (open && e.key === "Escape") set(false, true);
    });
    var mq = window.matchMedia("(min-width: 64rem)");
    var onChange = function () {
      if (mq.matches && open) set(false, false);
    };
    if (mq.addEventListener) mq.addEventListener("change", onChange);
  }

  /** 공유 버튼(data-share): 휴대폰 공유 창 또는 주소 복사. 결과를 화면 아래에 잠깐 알려 줍니다 */
  function bindShare() {
    var toast = document.createElement("p");
    toast.className = "toast";
    toast.setAttribute("role", "status");
    toast.setAttribute("aria-live", "polite");
    document.body.appendChild(toast);
    var timer;
    GD.toast = function (msg) {
      toast.textContent = msg;
      toast.classList.add("is-on");
      clearTimeout(timer);
      timer = setTimeout(function () {
        toast.classList.remove("is-on");
      }, 3500);
    };
    document.addEventListener("click", function (e) {
      var b = e.target.closest && e.target.closest("[data-share]");
      if (!b) return;
      GD.shareLink(document.title).then(function (r) {
        if (r === "copied") GD.toast("이 페이지 주소를 복사했습니다. 문자나 메신저에 붙여 넣어 보내세요.");
        if (r === "failed") GD.toast("주소를 복사하지 못했습니다. 화면 위 주소창의 주소를 직접 복사해 주세요.");
      });
    });
  }

  GD.renderLayout = function () {
    var body = document.body;
    var current = body.getAttribute("data-nav") || "";
    var main = document.getElementById("main");

    var skip = document.createElement("a");
    skip.className = "skip-link";
    skip.href = "#main";
    skip.textContent = "본문 바로가기";

    var header = document.createElement("div");
    header.innerHTML = headerHtml(current);

    var footer = document.createElement("div");
    footer.innerHTML = footerHtml() + actionBarHtml(body.getAttribute("data-bar"));

    body.insertBefore(skip, body.firstChild);
    while (header.firstChild) body.insertBefore(header.firstChild, main);
    while (footer.firstChild) body.appendChild(footer.firstChild);

    bindDropdowns();
    bindMobileMenu();
    bindShare();
  };
})();
