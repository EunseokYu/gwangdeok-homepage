/**
 * 제품 상세 페이지
 *
 * products/<slug>.html 의 <main data-slug="..."> 값으로 data/products.js 에서 제품을 찾아 아래 순서로 그립니다.
 *   ① 핵심 정보: (PC) 왼쪽 사진 · 오른쪽 제품명·장점·구성·가격·상담 버튼 / (휴대폰) 사진 → 정보
 *   ② 생활 방식: 생활상의 장점 → 공간 구성 → 사양·마감 → 추천 고객
 *   ③ 사진 갤러리 (사진이 2장 이상일 때만, 공간별 분류 버튼)
 *   ④ 평면과 공간 구성 (#plan)
 *   ⑤ 기본 사양 (#specs)
 *   ⑥ 선택 옵션과 예상 금액 (#options, #estimate)
 *   ⑦ 가격 및 설치 비용 (#price)
 *   ⑧ 상담 안내
 *
 * 가격 계산은 js/pricing.js(GD.price, GD.quote) 한 곳에서만 합니다.
 * 값이 비어 있는(null) 항목은 늘어놓지 않고, 필요한 곳에 ‘상담 시 안내’를 한 번만 적습니다.
 */
(function () {
  "use strict";
  var GD = window.GD;
  var esc = GD.esc;
  var product;

  var SPACE_ORDER = ["외관", "거실", "주방", "침실", "방", "화장실", "욕실", "다락", "마감"];

  function has(list) {
    return list && list.length > 0;
  }
  function filled(v) {
    return v != null && String(v).trim() !== "";
  }
  /** "약 33㎡" → "약 33㎡ (약 10평)" (평이 이미 적혀 있으면 그대로) */
  function withPyeong(text) {
    if (!filled(text) || /평/.test(text)) return text;
    var m = /([\d.]+)\s*(㎡|m²|m2|제곱미터)/.exec(text);
    if (!m) return text;
    var py = Math.round((parseFloat(m[1]) / 3.3058) * 10) / 10;
    return text + " (약 " + py + "평)";
  }
  function section(id, title, inner, extra) {
    return (
      '<section class="pd-sec' + (extra ? " " + extra : "") + '" id="' + id + '" aria-labelledby="' + id + '-title">' +
      '<h2 class="pd-sec__title" id="' + id + '-title">' + esc(title) + "</h2>" + inner + "</section>"
    );
  }

  /* ───── ① 대표 사진 ───── */

  var hero = { list: [], index: 0 };

  function heroSlideHtml() {
    var img = hero.list[hero.index];
    if (!img) return '<span class="pd-slide__empty">' + GD.placeholder(product.name + " 사진 준비 중") + "</span>";
    return (
      '<button type="button" class="pd-slide__photo" data-lightbox="hero" data-index="' + hero.index + '" aria-label="사진 크게 보기: ' + esc(img.alt) + '">' +
      '<img src="' + esc(GD.url(img.src)) + '" alt="' + esc(img.alt) + '" width="' + (img.width || "") + '" height="' + (img.height || "") +
      '" fetchpriority="high" data-hero-src="' + esc(img.src) + '">' +
      GD.imageLabelHtml(img) +
      '<span class="pd-slide__zoom">' + GD.icon("expand", "icon--sm") + "크게 보기</span>" +
      "</button>"
    );
  }
  function heroMetaHtml() {
    var img = hero.list[hero.index];
    if (!img) return "";
    return (
      (hero.list.length > 1 ? '<span class="pd-slide__count">' + (hero.index + 1) + " / " + hero.list.length + "</span>" : "") +
      (img.space ? '<span class="pd-slide__space">' + esc(img.space) + "</span>" : "") +
      (img.caption ? '<span class="pd-slide__cap">' + esc(img.caption) + "</span>" : "")
    );
  }
  function heroHtml() {
    var multi = hero.list.length > 1;
    return (
      '<div class="pd-slide" data-hero>' +
      '<div class="pd-slide__stage">' + heroSlideHtml() +
      (multi
        ? '<button type="button" class="pd-slide__arrow pd-slide__arrow--prev" data-hero-go="-1" aria-label="이전 사진">' + GD.icon("left", "icon--md") + "</button>" +
          '<button type="button" class="pd-slide__arrow pd-slide__arrow--next" data-hero-go="1" aria-label="다음 사진">' + GD.icon("right", "icon--md") + "</button>"
        : "") +
      "</div>" +
      '<p class="pd-slide__meta" aria-live="polite">' + heroMetaHtml() + "</p>" +
      "</div>"
    );
  }
  function updateHero() {
    var box = document.querySelector("[data-hero]");
    if (box) box.outerHTML = heroHtml();
  }
  function goHero(delta, keepFocus) {
    var n = hero.list.length;
    if (n < 2) return;
    hero.index = (hero.index + delta + n) % n;
    updateHero();
    if (keepFocus) {
      var b = document.querySelector('[data-hero-go="' + delta + '"]');
      if (b) b.focus();
    }
  }

  /* ───── ① 핵심 정보 ───── */

  function comparables() {
    return GD.publicProducts().filter(function (p) {
      return p.slug !== product.slug && p.category === product.category;
    });
  }

  function infoHtml(cat) {
    var p = product;
    var ls = p.lifestyle || {};
    var size = p.size || {};
    var facts = [];
    if (filled(p.layoutSummary)) facts.push(["공간 구성", esc(p.layoutSummary)]);
    if (size.interior && filled(size.interior.value)) facts.push(["실내 면적", esc(withPyeong(size.interior.value))]);
    (p.keySpecs || []).forEach(function (s) {
      if (s && filled(s.label) && filled(s.value) && !/면적/.test(s.label)) facts.push([esc(s.label), esc(s.value)]);
    });
    var img = hero.list[0];
    var shown = (img && img.optionsShown) || [];
    var others = comparables();
    return (
      '<div class="pd-info">' +
      '<p class="pd-info__cat">' + esc(cat.fullLabel) + "</p>" +
      '<h1 class="pd-info__name">' + esc(p.name) + "</h1>" +
      (ls.headline || p.tagline ? '<p class="pd-info__line">' + esc(ls.headline || p.tagline) + "</p>" : "") +
      (facts.length
        ? '<dl class="pd-info__facts">' +
          GD.join(facts, function (f) {
            return "<div><dt>" + f[0] + "</dt><dd>" + f[1] + "</dd></div>";
          }) +
          "</dl>"
        : "") +
      GD.priceBlock(p, "pd-info__price") +
      (shown.length
        ? '<p class="pd-info__shown"><strong>사진 속 선택 옵션</strong> ' + esc(shown.join(", ")) + " — 본체 가격에 포함되지 않습니다.</p>"
        : "") +
      '<div class="pd-info__actions">' +
      GD.callButton("이 모델 전화 상담", "btn--block") +
      ((p.options || []).length ? '<a class="btn btn--outline btn--lg btn--block" href="#estimate">옵션 선택 · 예상 금액</a>' : "") +
      "</div>" +
      '<p class="pd-info__links">' +
      '<button type="button" class="link-btn" data-share>' + GD.icon("external", "icon--sm") + "제품 링크 공유</button>" +
      (others.length
        ? '<a class="link-btn" href="' + esc(GD.url("compare.html?items=" + [p.slug].concat(others.map(function (o) { return o.slug; })).slice(0, 3).join(","))) + '">' +
          GD.icon("right", "icon--sm") + "다른 모델과 비교하기</a>"
        : "") +
      "</p></div>"
    );
  }

  /* ───── ② 생활 방식 ───── */

  function lifeHtml() {
    var p = product;
    var ls = p.lifestyle || {};
    var body = p.shortDescription || (has(ls.intro) ? ls.intro.join(" ") : null);
    var rooms = (p.rooms || []).filter(function (r) {
      return r && filled(r.name);
    });
    var finish = [];
    (p.specGroups || []).forEach(function (g) {
      (g.items || []).forEach(function (it) {
        if (filled(it.value) && /실내|바닥|난방/.test(it.label)) finish.push(it.value);
      });
    });
    var fits = (ls.fitsFor || []).filter(filled);
    var parts = "";
    if (p.tagline || body) {
      parts += '<div class="life__lead">' + (p.tagline ? '<p class="life__hook">' + esc(p.tagline) + "</p>" : "") + (body ? '<p class="life__body">' + esc(body) + "</p>" : "") + "</div>";
    }
    var rows = "";
    if (rooms.length)
      rows += "<div><dt>공간 구성</dt><dd>" + esc(rooms.map(function (r) {
        return r.note ? r.name + "(" + r.note + ")" : r.name;
      }).join(" · ")) + "</dd></div>";
    if (finish.length) rows += "<div><dt>사양과 마감</dt><dd>" + esc(finish.join(" · ")) + "</dd></div>";
    if (fits.length)
      rows += '<div><dt>이런 분께 어울립니다</dt><dd><ul class="dot-list">' + GD.join(fits, function (f) {
        return "<li>" + esc(f) + "</li>";
      }) + "</ul></dd></div>";
    if (rows) parts += '<dl class="life__rows">' + rows + "</dl>";
    if (!parts) return "";
    return section("life", "이런 생활을 위한 집입니다", '<div class="life">' + parts + "</div>");
  }

  /* ───── ③ 갤러리 ───── */

  var gallery = [];
  var galleryFilter = "all";
  function sortedImages() {
    function rank(img) {
      var i = SPACE_ORDER.indexOf(img.space);
      return i < 0 ? SPACE_ORDER.length : i;
    }
    return hero.list
      .map(function (img, i) {
        return { img: img, i: i };
      })
      .sort(function (a, b) {
        return rank(a.img) - rank(b.img) || a.i - b.i;
      })
      .map(function (x) {
        return x.img;
      });
  }
  function galleryGridHtml() {
    var all = sortedImages();
    gallery = all.filter(function (img) {
      return galleryFilter === "all" || img.space === galleryFilter;
    });
    GD.registerImageSet("gallery", gallery, product.name + " 사진");
    return (
      '<ul class="pd-grid">' +
      GD.join(gallery, function (img, i) {
        return (
          '<li class="pd-grid__item" data-gallery-src="' + esc(img.src) + '"><figure>' +
          '<button type="button" class="pd-grid__btn" data-lightbox="gallery" data-index="' + i + '" aria-label="' + esc((img.space || "사진") + " 크게 보기") + '">' +
          GD.imageFrame(img, { aspect: "frame--4x3", srcKey: img.src }) +
          "</button>" +
          (img.space ? '<figcaption class="pd-grid__cap">' + esc(img.space) + "</figcaption>" : "") +
          "</figure></li>"
        );
      }) +
      "</ul>"
    );
  }
  function galleryHtml() {
    // 사진이 한 장뿐이면 위 대표 사진과 같은 사진을 반복하지 않습니다
    if (hero.list.length < 2) return "";
    var spaces = [];
    sortedImages().forEach(function (img) {
      if (img.space && spaces.indexOf(img.space) < 0) spaces.push(img.space);
    });
    var chips =
      spaces.length > 1
        ? '<div class="chips-filter" role="group" aria-label="사진 분류">' +
          GD.join(["all"].concat(spaces), function (s) {
            var on = s === galleryFilter;
            return '<button type="button" class="chip' + (on ? " is-on" : "") + '" aria-pressed="' + on + '" data-gallery-filter="' + esc(s) + '">' + esc(s === "all" ? "전체" : s) + "</button>";
          }) +
          "</div>"
        : "";
    return section("photos", "사진", chips + '<div data-gallery-grid>' + galleryGridHtml() + "</div>");
  }
  function redrawGallery() {
    var box = document.querySelector("[data-gallery-grid]");
    if (box) box.innerHTML = galleryGridHtml();
    document.querySelectorAll("[data-gallery-filter]").forEach(function (b) {
      var on = b.getAttribute("data-gallery-filter") === galleryFilter;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", String(on));
    });
  }

  /** 파일이 없는 사진은 대표 사진·갤러리·크게 보기에서 빼 줍니다 */
  function dropMissing(src) {
    var before = hero.list.length;
    var current = hero.list[hero.index];
    hero.list = hero.list.filter(function (img) {
      return img.src !== src;
    });
    if (hero.list.length === before) return;
    var ci = hero.list.indexOf(current);
    hero.index = ci >= 0 ? ci : Math.min(hero.index, Math.max(0, hero.list.length - 1));
    GD.registerImageSet("hero", hero.list, product.name + " 사진");
    updateHero();
    if (hero.list.length < 2) {
      var sec = document.getElementById("photos");
      if (sec) sec.remove();
    } else redrawGallery();
  }

  /* ───── ④ 평면과 공간 구성 ───── */

  function planHtml() {
    var p = product;
    var size = p.size || {};
    var rows = [
      ["외부 규격", size.exterior, "외부 규격"],
      ["실내 면적", size.interior, "실내"],
      ["다락 면적", size.loft, "다락"],
      ["데크 면적", size.deck, "데크"],
    ].filter(function (r) {
      return r[1] && filled(r[1].value);
    });
    var rooms = (p.rooms || []).filter(function (r) {
      return r && filled(r.name);
    });
    var plan = p.floorPlan
      ? '<button type="button" class="pd-plan__img" data-lightbox="plan" data-index="0" aria-label="평면도 크게 보기">' +
        GD.imageFrame(p.floorPlan, { aspect: "frame--4x3", placeholderLabel: "평면도 준비 중" }) +
        '<span class="pd-slide__zoom">' + GD.icon("expand", "icon--sm") + "크게 보기</span></button>"
      : '<p class="pd-plan__none">평면도는 준비 중입니다. 필요하시면 전화로 요청해 주세요.</p>';
    var table = rows.length
      ? '<dl class="kv">' +
        GD.join(rows, function (r) {
          return (
            "<div><dt>" + r[0] + "</dt><dd>" + esc(r[0] === "실내 면적" ? withPyeong(r[1].value) : r[1].value) +
            (r[1].basis ? '<span class="kv__note">' + esc(r[1].basis) + "</span>" : "") + "</dd></div>"
          );
        }) +
        "</dl>"
      : "";
    var roomList = rooms.length
      ? '<ul class="rooms">' +
        GD.join(rooms, function (r) {
          return '<li><span class="rooms__name">' + esc(r.name) + "</span>" + (r.note ? '<span class="rooms__note">' + esc(r.note) + "</span>" : "") + "</li>";
        }) +
        "</ul>"
      : "";
    if (!rows.length && !rooms.length && !p.floorPlan) {
      return section("plan", "평면과 공간 구성", '<p class="text-lg">평면도와 크기는 상담 시 안내합니다.</p>');
    }
    return section(
      "plan",
      "평면과 공간 구성",
      '<div class="pd-plan' + (p.floorPlan ? " pd-plan--with-img" : "") + '">' +
        "<div>" + plan + "</div>" +
        "<div>" +
        (roomList ? '<h3 class="pd-h3">공간</h3>' + roomList : "") +
        (table ? '<h3 class="pd-h3">크기</h3>' + table : '<p class="text-lg">크기는 상담 시 안내합니다.</p>') +
        (size.loft || size.deck ? '<p class="pd-foot">다락과 데크 면적은 실내 면적에 포함하지 않고 따로 적었습니다.</p>' : "") +
        "</div></div>"
    );
  }

  /* ───── ⑤ 기본 사양 ───── */

  function specsHtml() {
    var groups = product.specGroups || [];
    var anyMissing = false;
    var html = "";
    groups.forEach(function (g) {
      var items = (g.items || []).filter(function (it) {
        if (!filled(it.value)) {
          anyMissing = true;
          return false;
        }
        return true;
      });
      if (!items.length) return;
      html +=
        '<div class="spec"><h3 class="spec__group">' + esc(g.group) + '</h3><dl class="spec__list">' +
        GD.join(items, function (it) {
          return "<div><dt>" + esc(it.label) + "</dt><dd>" + esc(it.value) + (it.hint ? '<span class="spec__hint">' + esc(it.hint) + "</span>" : "") + "</dd></div>";
        }) +
        "</dl></div>";
    });
    if (!html) return section("specs", "기본 사양", '<p class="text-lg">세부 사양은 상담 시 안내합니다.</p>');
    return section("specs", "기본 사양", '<div class="specs">' + html + "</div>" + (anyMissing ? '<p class="pd-foot">그 밖의 세부 사양은 상담 시 안내합니다.</p>' : ""));
  }

  /* ───── ⑥ 선택 옵션과 예상 금액 ───── */

  var quote;
  function optionList() {
    return (product.options || []).filter(function (o) {
      return o && filled(o.name);
    });
  }
  function optionsHtml() {
    var opts = optionList();
    if (!opts.length) {
      return section("options", "선택 옵션", '<p class="text-lg">선택 옵션은 상담 시 안내합니다.</p><p class="pd-foot">목록에 없는 구조·배치 변경은 비용과 기간을 검토한 뒤 가능 여부를 안내합니다.</p>');
    }
    quote = GD.quote.create(product);
    var list =
      '<fieldset class="opts"><legend class="sr-only">더할 옵션 고르기</legend>' +
      GD.join(opts, function (o, i) {
        var c = GD.price.optionCost(o);
        var id = "opt-" + i;
        return (
          '<div class="opt' + (c.priced ? "" : " opt--consult") + '">' +
          '<input type="checkbox" id="' + id + '" data-opt="' + i + '">' +
          '<label for="' + id + '"><span class="opt__name">' + esc(o.name) + (filled(o.range) ? '<span class="opt__range">' + esc(o.range) + "</span>" : "") + "</span>" +
          '<span class="opt__cost">' + esc(c.label) + "</span>" +
          (filled(o.vsBase) ? '<span class="opt__line">' + esc(o.vsBase) + "</span>" : "") +
          (o.schedule === "affects" ? '<span class="opt__line">제작 기간이 늘어날 수 있습니다.</span>' : "") +
          "</label></div>"
        );
      }) +
      "</fieldset>";
    return section(
      "options",
      "선택 옵션과 예상 금액",
      '<p class="pd-sec__desc">필요한 옵션을 고르면 예상 제품 금액이 바로 계산됩니다. 금액이 정해지지 않은 옵션은 상담 항목으로 따로 모입니다.</p>' +
        '<div class="estimate" id="estimate">' +
        '<div class="estimate__opts">' + list + "</div>" +
        '<div class="estimate__sum" aria-live="polite" data-estimate></div>' +
        "</div>" +
        '<p class="pd-foot">목록에 없는 구조·배치 변경과 옵션끼리 함께 설치할 수 있는지는 상담 후 확인해 드립니다.</p>'
    );
  }
  function estimateHtml() {
    var r = GD.quote.compute(product, quote);
    var w = GD.price.won;
    var pr = GD.price.of(product);
    var rows = [];
    if (pr.known) rows.push(["본체" + (pr.supply != null ? " (공급가액)" : ""), w(pr.supply != null ? pr.supply : pr.total)]);
    r.priced.forEach(function (o) {
      rows.push([o.name + (o.range ? " · " + o.range : ""), "+ " + w(o.amount)]);
    });
    var body = "";
    if (!r.known) {
      body = '<p class="estimate__none">이 제품은 ' + (r.isFrom ? "시작 가격으로 안내되어" : "가격이 정해지지 않아") + " 예상 금액을 계산하지 않습니다. 고르신 옵션을 알려 주시면 상담 때 함께 안내해 드립니다.</p>";
    } else {
      body =
        '<dl class="estimate__rows">' +
        GD.join(rows, function (x) {
          return "<div><dt>" + esc(x[0]) + "</dt><dd>" + esc(x[1]) + "</dd></div>";
        }) +
        (r.vatAmount != null ? '<div class="estimate__line"><dt>공급가액 합계</dt><dd>' + w(r.supply) + "</dd></div><div><dt>부가세 (10%)</dt><dd>" + w(r.vatAmount) + "</dd></div>" : "") +
        "</dl>" +
        '<p class="estimate__total"><span>예상 제품 금액' + (r.total != null ? " (부가세 포함)" : "") + "</span><strong>" +
        esc(r.total != null ? w(r.total) : w(r.supply)) + "</strong></p>" +
        (r.total != null ? '<p class="estimate__man">' + esc(GD.price.manwon(r.total)) + "</p>" : '<p class="estimate__man">부가세 포함 여부는 상담 시 안내합니다.</p>');
    }
    var consult = r.consult.length
      ? '<div class="estimate__consult"><p><strong>금액 상담이 필요한 옵션</strong> (예상 금액에 넣지 않았습니다)</p><ul class="dot-list">' +
        GD.join(r.consult, function (o) {
          return "<li>" + esc(o.name) + (o.range ? " · " + esc(o.range) : "") + "</li>";
        }) +
        "</ul></div>"
      : "";
    return (
      '<h3 class="estimate__title">예상 금액</h3>' +
      body +
      consult +
      '<p class="estimate__disclaimer">선택한 제품과 옵션을 기준으로 계산한 예상 금액입니다. 운송·설치 및 현장공사 비용은 포함되지 않으며, 최종 금액과 제작 가능 여부는 상담 후 확정됩니다.</p>' +
      '<div class="estimate__actions">' +
      GD.callButton("이 구성으로 전화 상담", "btn--block") +
      '<div class="estimate__minor">' +
      '<button type="button" class="btn btn--line" data-estimate-copy>' + GD.icon("copy", "icon--sm") + "선택 내용 복사</button>" +
      '<button type="button" class="btn btn--line" data-estimate-reset>선택 초기화</button>' +
      "</div>" +
      '<p class="estimate__tip">전화하시기 전에 ‘선택 내용 복사’를 눌러 두시면 문자나 메모로 바로 전하실 수 있습니다.</p>' +
      "</div>"
    );
  }
  function drawEstimate() {
    var box = document.querySelector("[data-estimate]");
    if (box && quote) box.innerHTML = estimateHtml();
  }

  /* ───── ⑦ 가격 및 설치 비용 ───── */

  function priceHtml() {
    var p = product;
    var scope = p.costScope || [];
    function items(status) {
      return scope
        .filter(function (s) {
          return s && filled(s.item) && (status === null ? s.status == null : s.status === status);
        })
        .map(function (s) {
          return s.item;
        });
    }
    var paidOptions = optionList()
      .filter(function (o) {
        return GD.price.optionCost(o).priced;
      })
      .map(function (o) {
        return o.name + " " + GD.price.won(o.cost.amount);
      });
    var consultOptions = optionList()
      .filter(function (o) {
        return !GD.price.optionCost(o).priced;
      })
      .map(function (o) {
        return o.name;
      });
    var inc = ["기본 사양 표의 구성과 마감"].concat(items("included"));
    var exc = items("excluded");
    var ask = items(null).concat(consultOptions.length ? ["금액 미정 옵션: " + consultOptions.join(", ")] : []);
    function bucket(cls, title, list, note) {
      if (!list.length) return "";
      return (
        '<div class="bucket bucket--' + cls + '"><h3 class="bucket__title">' + esc(title) + "</h3>" +
        (note ? '<p class="bucket__note">' + esc(note) + "</p>" : "") +
        '<ul class="dot-list">' + GD.join(list, function (x) {
          return "<li>" + esc(x) + "</li>";
        }) + "</ul></div>"
      );
    }
    var pr = GD.price.of(p);
    var sch = p.schedule || {};
    return section(
      "price",
      "가격 및 설치 비용",
      '<div class="pd-price">' +
        '<dl class="kv kv--price">' +
        GD.join(GD.price.rows(p), function (r) {
          return "<div><dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd></div>";
        }) +
        (pr.known && p.price.appliesTo ? "<div><dt>기준</dt><dd>" + esc(p.price.appliesTo) + "</dd></div>" : "") +
        (filled(sch.productionNote) ? "<div><dt>제작 일정</dt><dd>" + esc(sch.productionNote) + "</dd></div>" : "") +
        "</dl>" +
        '<p class="pd-price__lead">본체 가격은 집 자체의 가격입니다. 실제로 준비하실 금액은 여기에 선택 옵션과 설치 장소에 따른 비용이 더해집니다.</p>' +
        '<div class="buckets">' +
        bucket("base", "본체 가격에 포함", inc) +
        bucket("paid", "유료 선택 옵션", paidOptions, "고르신 경우에만 더해집니다.") +
        bucket("extra", "별도 비용", exc, "본체 가격에 들어 있지 않습니다.") +
        bucket("site", "현장 확인 후 안내", ask, "설치 장소를 확인한 뒤 금액을 알려 드립니다.") +
        "</div>" +
        (filled(sch.siteNote) ? '<p class="pd-foot">' + esc(sch.siteNote) + "</p>" : "") +
        '<p class="mt-4"><a class="link-strong" href="' + GD.url("process.html#cost") + '">비용이 왜 달라지는지 자세히 보기</a></p>' +
        "</div>"
    );
  }

  /* ───── ⑧ 상담 ───── */

  function footerHtml(cat) {
    var real = GD.casesForProduct(product).filter(function (c) {
      return !c.isExample;
    });
    var checklist = (GD.productConsultChecklist || []).map(function (c) {
      return c.title;
    });
    return (
      (real.length ? section("cases", "이 모델의 시공 사례", GD.cardGrid(real, function (c) {
        return GD.caseCard(c);
      })) : "") +
      '<section class="pd-end" id="consult" aria-labelledby="consult-title">' +
      '<h2 id="consult-title" class="pd-end__title">이 모델이 마음에 드시나요?</h2>' +
      '<p class="pd-end__desc">설치 예정 지역과 사용 목적을 알려 주시면 제품 구성과 설치 조건을 함께 안내해 드립니다.</p>' +
      (checklist.length ? '<p class="pd-end__prep">알려 주시면 좋은 것: ' + esc(checklist.join(" · ")) + "</p>" : "") +
      '<div class="pd-end__actions">' +
      GD.callButton("이 모델 전화 상담 " + GD.company.phone.main) +
      '<a class="btn btn--outline btn--lg" href="' + esc(GD.url("products.html?category=" + cat.id)) + '">제품 목록으로</a>' +
      '<button type="button" class="btn btn--outline btn--lg" data-share>제품 링크 공유</button>' +
      "</div></section>"
    );
  }

  /* ───── 동작 ───── */

  function openTarget(hash, smooth) {
    if (!hash || hash.length < 2) return false;
    var el = document.getElementById(decodeURIComponent(hash.slice(1)));
    if (!el) return false;
    el.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" });
    return true;
  }

  var bound = false;
  function bindOnce() {
    if (bound) return;
    bound = true;
    document.addEventListener("click", function (e) {
      var t = e.target;
      if (!t.closest) return;
      var go = t.closest("[data-hero-go]");
      if (go) return goHero(Number(go.getAttribute("data-hero-go")), true);
      var gf = t.closest("[data-gallery-filter]");
      if (gf) {
        galleryFilter = gf.getAttribute("data-gallery-filter");
        return redrawGallery();
      }
      if (t.closest("[data-estimate-reset]")) {
        quote = GD.quote.reset(quote);
        document.querySelectorAll("[data-opt]").forEach(function (c) {
          c.checked = false;
        });
        drawEstimate();
        GD.toast && GD.toast("선택을 모두 지웠습니다.");
        return;
      }
      if (t.closest("[data-estimate-copy]")) {
        var text = GD.quote.summaryText(product, GD.quote.compute(product, quote));
        GD.copyText(text).then(function (ok) {
          GD.toast && GD.toast(ok ? "선택 내용을 복사했습니다. 문자나 메모에 붙여 넣으세요." : "복사하지 못했습니다. 화면의 내용을 보고 말씀해 주세요.");
        });
      }
    });
    document.addEventListener("change", function (e) {
      var c = e.target;
      if (!c.hasAttribute || !c.hasAttribute("data-opt")) return;
      quote = GD.quote.toggle(quote, Number(c.getAttribute("data-opt")), c.checked);
      drawEstimate();
    });
    document.addEventListener("keydown", function (e) {
      if (document.querySelector("dialog[open]")) return;
      if (!e.target.closest || !e.target.closest("[data-hero]")) return;
      if (e.key === "ArrowRight") goHero(1, true);
      if (e.key === "ArrowLeft") goHero(-1, true);
    });
    var startX = null;
    document.addEventListener("touchstart", function (e) {
      startX = e.target.closest && e.target.closest(".pd-slide__stage") ? e.touches[0].clientX : null;
    }, { passive: true });
    document.addEventListener("touchend", function (e) {
      if (startX == null) return;
      var dx = e.changedTouches[0].clientX - startX;
      startX = null;
      if (Math.abs(dx) > 50) goHero(dx < 0 ? 1 : -1, false);
    });
    window.addEventListener("hashchange", function () {
      openTarget(window.location.hash, true);
    });
    document.addEventListener(
      "error",
      function (e) {
        var t = e.target;
        if (!t || t.tagName !== "IMG" || !product) return;
        var src = t.getAttribute("data-hero-src") || t.getAttribute("data-src-key");
        if (src) dropMissing(src);
      },
      true
    );
  }

  GD.renderProductDetail = function (main) {
    var slug = main.getAttribute("data-slug");
    product = GD.getProduct(slug);
    if (!product) {
      main.innerHTML =
        '<div class="container section-y"><h1 class="h-page">제품 정보를 찾을 수 없습니다</h1>' +
        '<p class="mt-4 text-lg text-soft">제품이 정리되었거나 주소가 바뀌었을 수 있습니다.</p>' +
        '<p class="mt-6"><a class="btn btn--primary" href="' + GD.url("products.html") + '">제품 안내로 가기</a></p></div>';
      return;
    }
    var cat = GD.getCategory(product.category);
    hero.list = (product.images || []).filter(function (img) {
      return img && img.src;
    });
    hero.index = 0;
    galleryFilter = "all";
    GD.registerImageSet("hero", hero.list, product.name + " 사진");
    if (product.floorPlan) GD.registerImageSet("plan", [product.floorPlan], product.name + " 평면도");

    main.innerHTML =
      '<div class="container pd">' +
      '<div class="pt-crumb">' +
      GD.breadcrumb([
        { label: "홈", href: "index.html" },
        { label: "주택·쉼터", href: "products.html" },
        { label: cat.label, href: "products.html?category=" + cat.id },
        { label: product.name },
      ]) +
      "</div>" +
      (product.isExample
        ? GD.notice("<strong>개발용 예시 제품</strong>입니다. 사진은 실제 제품 사진이 아니며, 수치와 가격은 회사 확인 후 채워집니다.", "mb-6")
        : "") +
      (product.availability === "discontinued" ? GD.notice("<strong>현재 판매하지 않는 제품입니다.</strong> 비슷한 구성은 전화로 문의해 주세요.", "mb-6") : "") +
      '<div class="pd-top">' +
      '<div class="pd-media">' + heroHtml() + "</div>" +
      infoHtml(cat) +
      "</div>" +
      lifeHtml() +
      galleryHtml() +
      planHtml() +
      specsHtml() +
      optionsHtml() +
      priceHtml() +
      footerHtml(cat) +
      "</div>";

    drawEstimate();
    bindOnce();
    setTimeout(function () {
      main.querySelectorAll("img[data-hero-src], img[data-src-key]").forEach(function (img) {
        if (img.complete && img.naturalWidth === 0) dropMissing(img.getAttribute("data-hero-src") || img.getAttribute("data-src-key"));
      });
    }, 0);
    if (window.location.hash) openTarget(window.location.hash, false);
  };
})();
