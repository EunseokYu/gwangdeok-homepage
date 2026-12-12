/**
 * 페이지 시작 — 각 HTML 파일에서 data-component="..." 자리에 알맞은 내용을 채웁니다.
 *
 * 사용할 수 있는 자리 (HTML 에 <div data-component="이름"></div> 로 적습니다)
 *   product-browser   분류 버튼 + 제품 카드 목록  (data-url="true" 이면 주소의 ?category= 와 연결)
 *   case-list         시공 사례 카드 목록        (data-limit="3" 으로 개수 제한)
 *   faq               자주 묻는 질문             (data-ids="lead-time,site-preparation" 으로 일부만)
 *   steps             제작·설치 단계             (data-detailed="true" 이면 세부 내용 포함)
 *   cost-guide        비용 구성 안내
 *   contact           전화 상담 + 주소·지도
 *   call-banner       페이지 마지막 상담 안내 띠  (data-title="제목")
 *   categories        제품 분류 설명
 *   checklist         상담 전 준비물
 *   businesses        회사가 하는 일
 *   company-info      회사 정보 표
 *   featured-products 메인 대표 모델 (실제 판매 제품만)   principles  메인 ‘좋은 집’ 세 가지 생각
 *   philosophy        회사 안내 브랜드 철학 본문          case-portfolio 실제 시공 사례 (없으면 감싼 섹션째 숨김)
 *   guide-links       메인 주택 가이드 바로가기           types       농막·쉼터 나란히 보기
 *   workshop          제작 현장 사진 (없으면 숨김)        compare     모델 비교 (compare.html)
 *   notice-products / notice-faq   사진·초안 안내 (해당 없으면 자동으로 사라짐)
 * 전화번호 링크: <a data-tel="main"> (대표전화) / <a data-tel="mobile"> (휴대전화)
 */
(function () {
  "use strict";
  var GD = window.GD;
  var esc = GD.esc;

  /* ───── 제품 안내 페이지 머리말: 고른 분류의 이름과 설명을 크게 보여 줍니다 ───── */
  var introDefault = null;
  function updateCategoryIntro(active) {
    var box = document.querySelector("[data-category-intro]");
    if (!box) return;
    if (introDefault === null) introDefault = { html: box.innerHTML, title: document.title };
    if (active === "all" || !GD.isCategory(active)) {
      box.innerHTML = introDefault.html;
      document.title = introDefault.title;
      return;
    }
    var c = GD.getCategory(active);
    box.innerHTML =
      GD.breadcrumb([{ label: "홈", href: "index.html" }, { label: "주택·쉼터", href: "products.html" }, { label: c.fullLabel }]) +
      '<div class="intro__title intro__title--cat"><h1>' + esc(c.fullLabel) + "</h1>" +
      (c.size ? '<span class="cat-card__size intro__size">' + esc(c.size) + "</span>" : "") + "</div>" +
      (c.headline ? '<p class="intro__headline">' + esc(c.headline) + "</p>" : "") +
      '<p class="intro__desc">' + esc(c.description) + "</p>" +
      (c.note ? '<p class="mt-3 text-base text-soft">' + esc(c.note) + "</p>" : "");
    document.title = c.fullLabel + " | " + GD.company.shortName;
  }

  /* ───── 제품 분류 버튼 + 카드 ───── */
  function productBrowser(el) {
    var useUrl = el.getAttribute("data-url") === "true";
    var heading = el.getAttribute("data-heading") || "h3";
    var filters = [{ id: "all", label: "전체" }].concat(
      GD.categories.map(function (c) {
        return { id: c.id, label: c.label };
      })
    );
    var active = "all";
    if (useUrl) {
      var param = new URLSearchParams(window.location.search).get("category");
      if (GD.isCategory(param)) active = param;
    }

    function draw() {
      var visible = GD.publicProducts().filter(function (p) {
        return active === "all" || p.category === active;
      });
      var activeLabel = filters.filter(function (f) {
        return f.id === active;
      })[0].label;
      el.innerHTML =
        '<div class="filters" role="group" aria-label="제품 분류 선택">' +
        GD.join(filters, function (f) {
          var on = f.id === active;
          var n = GD.publicProducts().filter(function (p) {
            return f.id === "all" || p.category === f.id;
          }).length;
          return (
            '<button type="button" class="filters__btn' + (on ? " is-on" : "") + (n ? "" : " is-empty") + '" aria-pressed="' + on + '" data-filter="' + f.id + '">' +
            esc(f.label) + '<span class="filters__n">' + (n ? n : "준비 중") + "</span></button>"
          );
        }) +
        "</div>" +
        '<p class="filters__count" aria-live="polite"><strong>' + esc(activeLabel) + "</strong> " + (visible.length ? "모델 " + visible.length + "개" : "등록된 모델 준비 중") + "</p>" +
        (visible.length
          ? GD.modelGrid(visible, heading)
          : '<div class="empty-note mt-4"><p>이 분류는 홈페이지에 등록된 모델을 정리하고 있습니다.</p><p class="mt-2">원하시는 크기와 용도를 전화로 알려 주시면 제작 가능한 구성을 안내해 드립니다. <a class="link-strong text-brand" href="' +
            GD.telHref(GD.company.phone.main) + '">' + esc(GD.company.phone.main) + "</a></p></div>");
      GD.checkBrokenImages(el);
      if (useUrl) updateCategoryIntro(active);
    }

    el.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-filter]");
      if (!btn) return;
      active = btn.getAttribute("data-filter");
      if (useUrl) {
        var url = new URL(window.location.href);
        if (active === "all") url.searchParams.delete("category");
        else url.searchParams.set("category", active);
        try {
          window.history.replaceState(null, "", url.pathname + url.search + url.hash);
        } catch (err) {
          /* 내 컴퓨터에서 파일로 열었을 때 등 주소를 바꿀 수 없으면 화면만 바꿉니다 */
        }
      }
      draw();
      var again = el.querySelector('[data-filter="' + active + '"]');
      if (again) again.focus();
    });
    draw();
  }

  var components = {
    "product-browser": productBrowser,

    "case-list": function (el) {
      var limit = Number(el.getAttribute("data-limit") || 0);
      var heading = el.getAttribute("data-heading") || "h3";
      var real = GD.realCases();
      var list = limit ? real.slice(0, limit) : real;
      el.innerHTML = list.length
        ? GD.cardGrid(list, function (c) {
            return GD.caseCard(c, heading);
          })
        : '<div class="empty-note"><p>실제 시공 사례를 정리하고 있습니다.</p><p class="mt-2">설치 사례가 궁금하시면 전화로 문의해 주세요. 비슷한 조건의 사례를 말씀드리겠습니다.</p></div>';
    },

    /** 메인 ‘대표 모델’: 실제 판매 제품만, 늘어나면 자연스럽게 줄이 늘어남 */
    "featured-products": function (el) {
      var list = GD.publicProducts().filter(function (p) {
        return p.availability !== "discontinued";
      });
      if (!list.length) {
        el.innerHTML = '<div class="empty-note"><p>대표 모델을 준비하고 있습니다. 전화로 문의해 주시면 안내해 드립니다.</p></div>';
        return;
      }
      el.innerHTML = GD.modelGrid(list.slice(0, Number(el.getAttribute("data-limit") || 6)), "h3");
      GD.checkBrokenImages(el);
      var box = document.querySelector("[data-compare-link]");
      var groups = {};
      list.forEach(function (p) {
        (groups[p.category] = groups[p.category] || []).push(p.slug);
      });
      var pair = Object.keys(groups)
        .map(function (k) {
          return groups[k];
        })
        .filter(function (g) {
          return g.length > 1;
        })[0];
      if (box && pair) {
        box.innerHTML = '<a class="btn btn--outline btn--lg" href="' + esc(GD.url("compare.html?items=" + pair.slice(0, 3).join(","))) + '">' +
          (pair.length === 2 ? "두 모델 비교하기" : "모델 비교하기") + "</a>";
      }
    },

    /** 메인 ‘광덕건업이 생각하는 좋은 집’ */
    principles: function (el) {
      var list = (GD.brand && GD.brand.principles) || [];
      el.innerHTML =
        '<ol class="principles">' +
        GD.join(list, function (p, i) {
          return (
            '<li class="principles__item"><span class="principles__num" aria-hidden="true">' + String(i + 1).padStart(2, "0") + "</span>" +
            '<h3 class="principles__title">' + esc(p.title) + '</h3>' +
            (p.subtitle ? '<p class="principles__sub">' + esc(p.subtitle) + '</p>' : '') +
            '<p class="principles__body">' + esc(p.body) + "</p></li>"
          );
        }) +
        "</ol>";
    },

    /** 회사 안내 ‘브랜드 철학’ */
    philosophy: function (el) {
      var list = (GD.brand && GD.brand.philosophy) || [];
      el.innerHTML = '<div class="philosophy__text">' + GD.join(list, function (t) {
        return "<p>" + esc(t) + "</p>";
      }) + "</div>";
    },

    /** 실제 시공 사례 포트폴리오. 실제 사례가 없으면 감싸는 섹션째 숨김 (개발용 예시는 보이지 않음) */
    "case-portfolio": function (el) {
      var list = GD.realCases().slice(0, Number(el.getAttribute("data-limit") || 4));
      var wrap = el.closest("[data-hide-if-empty]");
      if (!list.length) {
        if (wrap) wrap.hidden = true;
        return;
      }
      if (wrap) wrap.hidden = false;
      el.innerHTML =
        '<ul class="folio">' +
        GD.join(list, function (c) {
          var product = c.productSlug ? GD.getProduct(c.productSlug) : null;
          var rows = [
            ["설치 지역", c.region],
            ["모델", product ? product.name : c.productLabel],
            ["면적", c.area],
            ["고객 요청", c.request],
            ["변경한 사양", c.changes],
            ["현장 특이사항", c.siteNote],
            ["시공 범위", c.work && c.work.length ? c.work.join(" · ") : null],
            ["시공 시기", c.completedAt],
          ].filter(function (r) {
            return r[1] != null && String(r[1]).trim() !== "";
          });
          return (
            '<li class="folio__item"><a class="folio__photo" href="' + esc(GD.caseUrl(c.slug)) + '" tabindex="-1" aria-hidden="true">' +
            GD.imageFrame(c.images && c.images[0], { aspect: "frame--16x10" }) + "</a>" +
            '<div class="folio__body"><h3 class="folio__title"><a href="' + esc(GD.caseUrl(c.slug)) + '">' + esc(c.title) + "</a></h3>" +
            '<dl class="folio__facts">' + GD.join(rows, function (r) {
              return "<div><dt>" + esc(r[0]) + "</dt><dd>" + esc(r[1]) + "</dd></div>";
            }) + "</dl></div></li>"
          );
        }) +
        "</ul>";
    },

    /** 메인 ‘집을 놓기 전, 알아두면 좋은 것들’ */
    "guide-links": function (el) {
      var links = [
        { q: "본체 가격 외에 어떤 비용이 발생할까요?", a: "운송·장비·기초·전기와 물 연결처럼 설치 장소에 따라 달라지는 비용을 항목별로 설명합니다.", href: "process.html#cost" },
        { q: "내 땅에도 설치할 수 있을까요?", a: "진입로, 기초를 놓을 자리, 토지 용도에 따른 신고 절차 등 미리 확인할 것들을 정리했습니다.", href: "process.html#prepare" },
        { q: "제작부터 설치까지 어떻게 진행되나요?", a: "상담과 현장 확인부터 제작, 운송·설치까지의 순서입니다.", href: "process.html#steps" },
        { q: "농막과 농촌체류형 쉼터는 어떻게 다를까요?", a: "두 시설의 규모와 쓰임을 나란히 정리했습니다. 설치 가능 여부는 토지마다 확인이 필요합니다.", href: "process.html#types" },
      ];
      el.innerHTML =
        '<ul class="guide-links">' +
        GD.join(links, function (l) {
          return (
            '<li><a class="guide-links__item" href="' + esc(GD.url(l.href)) + '"><span class="guide-links__q">' + esc(l.q) + "</span>" +
            '<span class="guide-links__a">' + esc(l.a) + "</span>" + GD.icon("right", "guide-links__arrow") + "</a></li>"
          );
        }) +
        "</ul>";
    },

    /** 주택 가이드 ‘농막과 농촌체류형 쉼터’ — data/categories.js 의 내용을 나란히 */
    types: function (el) {
      var ids = (el.getAttribute("data-ids") || "farm-hut,shelter").split(",");
      var list = GD.categories.filter(function (c) {
        return ids.indexOf(c.id) >= 0;
      });
      el.innerHTML =
        '<div class="types">' +
        GD.join(list, function (c) {
          return (
            '<div class="types__col"><h3 class="types__name">' + esc(c.fullLabel) + "</h3>" +
            (c.size ? '<p class="types__size">' + esc(c.size) + "</p>" : "") +
            (c.headline ? '<p class="types__headline">' + esc(c.headline) + "</p>" : "") +
            '<p class="types__desc">' + esc(c.description) + "</p>" +
            (c.note ? '<p class="types__note">' + esc(c.note) + "</p>" : "") +
            '<p class="mt-4"><a class="link-strong" href="' + esc(GD.url("products.html?category=" + c.id)) + '">' + esc(c.fullLabel) + " 보기</a></p></div>"
          );
        }) +
        "</div>" +
        '<p class="types__legal">면적·입지·신고 기준은 법령과 지자체 조례에 따라 정해지며 바뀔 수 있습니다. 설치 예정 토지에서 가능한지는 해당 시·군청에 확인하시고, 상담할 때 함께 살펴봐 드립니다.</p>';
    },

    /** 회사 안내 ‘제작 현장’: 등록된 실제 사진이 있을 때만 (없으면 섹션째 숨김) */
    workshop: function (el) {
      var photos = GD.workshopPhotos || [];
      var wrap = el.closest("[data-hide-if-empty]");
      if (!photos.length) {
        if (wrap) wrap.hidden = true;
        return;
      }
      GD.registerImageSet("workshop", photos, "제작 공장");
      el.innerHTML =
        '<ul class="pd-grid">' +
        GD.join(photos, function (ph, i) {
          return (
            '<li><figure><button type="button" class="pd-grid__btn" data-lightbox="workshop" data-index="' + i + '" aria-label="' + esc((ph.caption || "제작 공장 사진") + " 크게 보기") + '">' +
            GD.imageFrame(ph, { aspect: "frame--4x3" }) + "</button>" + (ph.caption ? '<figcaption class="pd-grid__cap">' + esc(ph.caption) + "</figcaption>" : "") + "</figure></li>"
          );
        }) +
        "</ul>";
    },

    /** 모델 비교 (compare.html) — 모든 값은 data/products.js 에서 가져옴 */
    compare: function (el) {
      var all = GD.publicProducts();
      var param = new URLSearchParams(window.location.search).get("items");
      var chosen = (param ? param.split(",") : [])
        .map(function (s) {
          return GD.getProduct(s.trim());
        })
        .filter(function (p) {
          return p;
        });
      if (chosen.length < 2) {
        // 주소에 고른 제품이 없으면: 같은 분류에 2개 이상 있는 첫 분류
        var by = {};
        all.forEach(function (p) {
          (by[p.category] = by[p.category] || []).push(p);
        });
        chosen = (Object.keys(by).map(function (k) {
          return by[k];
        }).filter(function (g) {
          return g.length > 1;
        })[0] || all).slice(0, 3);
      }
      if (chosen.length < 2) {
        el.innerHTML = '<div class="empty-note"><p>비교할 수 있는 모델이 아직 2개 이상 등록되지 않았습니다.</p></div>';
        return;
      }
      chosen = chosen.slice(0, 3);
      function cell(p, row) {
        var k = row.key;
        var none = '<span class="cmp__na">상담 시 안내</span>';
        if (row.from === "price") return '<strong class="cmp__price">' + esc(GD.price.headline(p)) + "</strong>" + '<span class="cmp__sub">' + esc(GD.price.notes(p).join(" · ")) + "</span>";
        if (row.from === "priceDiff") {
          if (p === chosen[0]) return '<span class="cmp__sub">기준</span>';
          var d = GD.price.diff(chosen[0], p);
          if (d == null) return none;
          return esc((d > 0 ? "+" : d < 0 ? "−" : "") + GD.price.manwon(Math.abs(d))) + '<span class="cmp__sub">' + esc(chosen[0].name) + " 대비</span>";
        }
        if (row.from === "keySpec") {
          var ks = (p.keySpecs || []).filter(function (s) {
            return s.label === k && s.value;
          })[0];
          return ks ? esc(ks.value) : none;
        }
        if (row.from === "size") {
          var sz = p.size && p.size[k];
          if (sz && sz.value) return esc(sz.value);
          if (k === "loft" && !(p.rooms || []).some(function (r) { return /다락/.test(r.name); })) return "없음";
          return none;
        }
        if (row.from === "rooms") {
          var rs = (p.rooms || []).map(function (r) {
            return r.name;
          });
          return rs.length ? esc(rs.join(" · ")) : none;
        }
        if (row.from === "hasRoom") {
          if (!(p.rooms || []).length) return none;
          var hit = (p.rooms || []).filter(function (r) {
            return r.name === k || r.name.indexOf(k) === 0;
          })[0];
          return hit ? "있음" + (hit.note ? '<span class="cmp__sub">' + esc(hit.note) + "</span>" : "") : "없음";
        }
        if (row.from === "spec") {
          var v = null;
          (p.specGroups || []).forEach(function (g) {
            (g.items || []).forEach(function (it) {
              if (v == null && it.label === k && it.value) v = it.value;
            });
          });
          return v ? esc(v) : none;
        }
        if (row.from === "field") return p[k] ? esc(p[k]) : none;
        if (row.from === "fitsFor") {
          var f = ((p.lifestyle || {}).fitsFor || []).filter(function (x) {
            return x;
          });
          return f.length ? '<ul class="cmp__list">' + GD.join(f, function (x) {
            return "<li>" + esc(x) + "</li>";
          }) + "</ul>" : none;
        }
        return none;
      }
      var cols = chosen.length;
      el.innerHTML =
        '<div class="cmp cmp--' + cols + '">' +
        '<table class="cmp__table"><caption class="sr-only">' + esc(chosen.map(function (p) {
          return p.name;
        }).join(", ")) + " 비교</caption>" +
        '<thead><tr><td class="cmp__corner"></td>' +
        GD.join(chosen, function (p) {
          var img = p.images && p.images[0];
          return (
            '<th scope="col" class="cmp__head"><a href="' + esc(GD.productUrl(p.slug)) + '">' +
            GD.imageFrame(img, { aspect: "frame--4x3" }) + '<span class="cmp__name">' + esc(p.name) + "</span></a></th>"
          );
        }) +
        "</tr></thead><tbody>" +
        GD.join(GD.compareRows || [], function (row) {
          return '<tr><th scope="row">' + esc(row.label) + "</th>" + GD.join(chosen, function (p) {
            return "<td>" + cell(p, row) + "</td>";
          }) + "</tr>";
        }) +
        '<tr class="cmp__actions"><th scope="row"><span class="sr-only">자세히 보기와 상담</span></th>' +
        GD.join(chosen, function (p) {
          return '<td><a class="btn btn--outline btn--block" href="' + esc(GD.productUrl(p.slug)) + '">자세히 보기<span class="sr-only">: ' + esc(p.name) + "</span></a>" +
            GD.callButton("전화 상담", "btn--block mt-3") + "</td>";
        }) +
        "</tr></tbody></table></div>" +
        '<p class="cmp__foot">가격은 본체 기준이며, 운송·설치와 현장공사 비용은 들어 있지 않습니다. ‘상담 시 안내’는 아직 등록되지 않은 정보입니다.</p>';
      GD.checkBrokenImages(el);
    },

    faq: function (el) {
      var ids = el.getAttribute("data-ids");
      var items = ids
        ? GD.faqs.filter(function (f) {
            return ids.split(",").indexOf(f.id) >= 0;
          })
        : GD.faqs;
      el.innerHTML = GD.faqList(items);
    },

    steps: function (el) {
      el.innerHTML = GD.renderSteps(el.getAttribute("data-detailed") === "true");
    },

    "cost-guide": function (el) {
      el.innerHTML = GD.costGuide(el.getAttribute("data-heading") || "h3");
    },

    contact: function (el) {
      el.innerHTML = GD.contactPanel();
    },

    "call-banner": function (el) {
      el.outerHTML = GD.callBanner(el.getAttribute("data-title"));
    },

    categories: function (el) {
      el.innerHTML =
        '<ul class="cat-cards">' +
        GD.join(GD.categories, function (c) {
          return (
            '<li class="panel cat-card"><h3 class="cat-card__name">' + esc(c.fullLabel) +
            (c.size ? '<span class="cat-card__size">' + esc(c.size) + "</span>" : "") + "</h3>" +
            (c.headline ? '<p class="cat-card__headline">' + esc(c.headline) + "</p>" : "") +
            '<p class="mt-3 text-lg">' + esc(c.description) + "</p>" +
            (c.note ? '<p class="mt-3 text-base text-soft">' + esc(c.note) + "</p>" : "") +
            "</li>"
          );
        }) +
        "</ul>";
    },

    checklist: function (el) {
      el.innerHTML =
        '<ul class="grid-2 checklist">' +
        GD.join(GD.consultationChecklist, function (c) {
          return "<li>" + GD.icon("check", "icon--md text-brand") + "<span>" + esc(c) + "</span></li>";
        }) +
        "</ul>";
    },

    businesses: function (el) {
      el.innerHTML =
        '<ul class="grid-3">' +
        GD.join(GD.company.businesses, function (b) {
          return '<li class="panel"><h3 class="panel__title">' + esc(b.title) + '</h3><p class="mt-3 text-lg">' + esc(b.description) + "</p></li>";
        }) +
        "</ul>";
    },

    "company-info": function (el) {
      var c = GD.company;
      var rows = [["회사명", esc(c.name)]];
      if (c.representative) rows.push(["대표", esc(c.representative)]);
      if (c.businessRegistrationNumber) rows.push(["사업자등록번호", esc(c.businessRegistrationNumber)]);
      rows.push(["대표전화", '<a class="link-strong text-brand" href="' + GD.telHref(c.phone.main) + '">' + esc(c.phone.main) + "</a>"]);
      rows.push(["휴대전화", '<a class="link-strong" href="' + GD.telHref(c.phone.mobile) + '">' + esc(c.phone.mobile) + "</a>"]);
      rows.push(["주소", esc(c.address)]);
      if (c.hours) rows.push(["상담 시간", esc(c.hours)]);
      el.innerHTML =
        '<dl class="info-table">' +
        GD.join(rows, function (r) {
          return "<div><dt>" + r[0] + "</dt><dd>" + r[1] + "</dd></div>";
        }) +
        "</dl>";
    },

    "notice-products": function (el) {
      var ai = GD.publicProducts().some(function (p) {
        return (p.images || []).some(function (i) {
          return i.isAiGenerated;
        });
      });
      el.innerHTML = ai
        ? '<p class="photo-note">‘AI 재현 이미지’로 표시된 사진은 실제 제품을 참고해 만든 이미지입니다. 사진 속 데크·어닝 등은 선택 옵션이며 본체 가격에 포함되지 않습니다.</p>'
        : "";
    },

    /** 고객 화면에는 실제 사례만 보이므로 예시 안내는 더 이상 필요 없습니다 (호환용으로 남겨 둠) */
    "notice-cases": function (el) {
      el.innerHTML = "";
    },

    "notice-faq": function (el) {
      el.innerHTML = GD.faqs.some(function (f) {
        return f.needsReview;
      })
        ? GD.notice("아래 답변은 회사 확인 전 초안입니다. 정확한 내용은 전화로 문의해 주세요.")
        : "";
    },

    "notice-design-photos": function (el) {
      components["notice-products"](el);
    },
  };

  /* ───── 시공 사례 상세 ───── */
  function renderCaseDetail(main) {
    var item = GD.getCase(main.getAttribute("data-slug"));
    if (!item) {
      main.innerHTML =
        '<div class="container section-y"><h1 class="h-page">사례를 찾을 수 없습니다</h1><p class="mt-6"><a class="btn btn--primary" href="' +
        GD.url("cases.html") + '">시공 사례 목록으로</a></p></div>';
      return;
    }
    var product = item.productSlug ? GD.getProduct(item.productSlug) : null;
    var rows = [];
    if (item.region) rows.push(["지역", esc(item.region)]);
    rows.push(["제품", product ? '<a class="link-strong text-brand" href="' + GD.productUrl(product.slug) + '">' + esc(item.productLabel) + "</a>" : esc(item.productLabel)]);
    if (item.work && item.work.length) rows.push(["시공 내용", esc(item.work.join(" · "))]);
    if (item.completedAt) rows.push(["완공", esc(item.completedAt)]);

    main.innerHTML =
      '<div class="container pt-crumb">' +
      GD.breadcrumb([{ label: "홈", href: "index.html" }, { label: "시공 사례", href: "cases.html" }, { label: item.title }]) +
      "</div>" +
      '<article class="container case-detail">' +
      '<h1 class="h-page">' + esc(item.title) + "</h1>" +
      (item.isExample ? GD.notice("이 사례는 화면 구성을 확인하기 위한 <strong>개발용 예시</strong>입니다. 실제 시공 사례가 아닙니다.", "mt-6 max-3xl") : "") +
      '<div class="split mt-8"><div class="split__main">' + GD.stripGallery("case", item.images, item.title) + "</div>" +
      '<div class="split__side"><h2 class="h-sub">사례 정보</h2><dl class="facts-list">' +
      GD.join(rows, function (r) {
        return "<div><dt>" + r[0] + "</dt><dd>" + r[1] + "</dd></div>";
      }) +
      '</dl><p class="mt-4 text-base text-soft">고객의 주소와 개인정보는 공개하지 않습니다.</p></div></div>' +
      '<section class="case-detail__text" aria-labelledby="case-description-title"><h2 id="case-description-title" class="h-section-sm">시공 내용</h2><div class="pd-text mt-5">' +
      GD.join(item.description, function (d) {
        return "<p>" + esc(d) + "</p>";
      }) +
      "</div></section>" +
      '<div class="btn-row mt-12">' +
      (product ? '<a class="btn btn--outline" href="' + GD.productUrl(product.slug) + '">이 제품 자세히 보기' + GD.icon("right") + "</a>" : "") +
      '<a class="btn btn--outline" href="' + GD.url("cases.html") + '">시공 사례 목록으로</a>' +
      "</div></article>" +
      GD.callBanner();
    GD.bindStrips(main);
  }

  function fillPhones() {
    document.querySelectorAll("[data-tel]").forEach(function (a) {
      var which = a.getAttribute("data-tel") === "mobile" ? "mobile" : "main";
      var num = GD.company.phone[which];
      a.setAttribute("href", GD.telHref(num));
      var target = a.querySelector("[data-tel-text]") || (a.children.length ? null : a);
      if (target) target.textContent = num;
    });
  }

  function start() {
    GD.renderLayout();
    var main = document.getElementById("main");
    var page = main.getAttribute("data-page");
    if (page === "product-detail") GD.renderProductDetail(main);
    if (page === "case-detail") renderCaseDetail(main);
    if (page === "check" && GD.renderChecks) GD.renderChecks(main);

    document.querySelectorAll("[data-component]").forEach(function (el) {
      var fn = components[el.getAttribute("data-component")];
      if (fn) fn(el);
    });
    fillPhones();
    GD.bindCopyButtons();
    GD.checkBrokenImages();

    // 다른 페이지에서 #위치 로 들어온 경우, 내용을 그린 뒤 그 위치로 이동합니다
    if (window.location.hash.length > 1) {
      var target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
      if (target) target.scrollIntoView();
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();
})();
