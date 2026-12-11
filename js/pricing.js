/**
 * 가격 계산과 표시 — 제품 카드·제품 상세·비교 화면·옵션 계산기가 모두 이 파일 하나를 씁니다.
 *
 * ■ 원본 가격(data/products.js 의 price)은 바꾸지 않고, 화면에 보일 값만 여기서 계산합니다.
 * ■ 계산 규칙
 *   - price.vat 가 "excluded"(부가세 별도)이면: 부가세 포함 = 금액 × 1.1 (원 단위 반올림)
 *   - price.vat 가 "included"(부가세 포함)이면: 금액을 그대로 부가세 포함 가격으로 씀 (세금을 다시 더하지 않음)
 *   - price.vat 가 null(확인 전)이면: 부가세를 계산하지 않고 ‘부가세 상담 시 안내’로 표시
 *   - 가격이 없거나 kind 가 "consult" 이면: ‘가격 상담’
 *   - 선택 옵션 금액의 부가세 기준은 그 제품 가격의 부가세 기준(price.vat)을 따릅니다.
 *   - 금액이 없는 옵션(별도 견적·비용 상담)은 0원으로 계산하지 않고 ‘상담 항목’으로 따로 모읍니다.
 *   - 운송·설치·현장공사처럼 현장마다 다른 비용은 어떤 합계에도 넣지 않습니다.
 *
 * ■ 옵션 계산기의 ‘선택 상태’와 ‘계산’은 화면 그리기와 분리되어 있습니다 (GD.quote).
 *   나중에 3D 설계 도구 등 다른 화면에서도 같은 계산을 그대로 쓸 수 있습니다.
 */
(function () {
  "use strict";
  var GD = (window.GD = window.GD || {});

  var VAT_RATE = 0.1;

  function num(v) {
    return typeof v === "number" && isFinite(v) ? v : null;
  }

  /** 33000000 → "33,000,000원" */
  function won(n) {
    return Number(n).toLocaleString("ko-KR") + "원";
  }

  /** 33000000 → "3,300만 원", 40436000 → "4,043만 6,000원", 125000000 → "1억 2,500만 원" */
  function manwon(n) {
    n = Math.round(n);
    var eok = Math.floor(n / 100000000);
    var man = Math.floor((n % 100000000) / 10000);
    var rest = n % 10000;
    var parts = [];
    if (eok) parts.push(eok.toLocaleString("ko-KR") + "억");
    if (man) parts.push(man.toLocaleString("ko-KR") + "만");
    if (!parts.length) return won(n);
    var text = parts.join(" ");
    return rest ? text + " " + rest.toLocaleString("ko-KR") + "원" : text + " 원";
  }

  /**
   * 제품 가격 정리
   * @returns {{known, kind, isFrom, vat, supply, vatAmount, total}}
   *   known=false 이면 가격 상담. total 이 null 이면 부가세 포함 금액을 계산할 수 없는 상태.
   */
  function of(product) {
    var p = (product && product.price) || {};
    var amount = num(p.amount);
    var out = { known: false, kind: p.kind || "consult", isFrom: p.kind === "from", vat: p.vat || null, supply: null, vatAmount: null, total: null };
    if (!p.kind || p.kind === "consult" || amount == null) return out;
    out.known = true;
    if (p.vat === "excluded") {
      out.supply = amount;
      out.vatAmount = Math.round(amount * VAT_RATE);
      out.total = amount + out.vatAmount;
    } else if (p.vat === "included") {
      out.total = amount;
    } else {
      out.supply = amount; // 부가세 기준 미확인: 그대로 두고 계산하지 않음
    }
    return out;
  }

  /** 카드·비교용 큰 글씨 한 줄 ("3,300만 원" / "3,300만 원부터" / "가격 상담") */
  function headline(product) {
    var pr = of(product);
    if (!pr.known) return "가격 상담";
    var base = pr.total != null ? pr.total : pr.supply;
    return manwon(base) + (pr.isFrom ? "부터" : "");
  }

  /** 큰 글씨 아래 설명 줄들 */
  function notes(product) {
    var pr = of(product);
    if (!pr.known) return ["설치 지역과 사양에 따라 상담 후 안내합니다."];
    var lines = [];
    if (pr.total != null) lines.push("부가세 포함 · 본체 기준");
    else lines.push("부가세 포함 여부 상담 시 안내 · 본체 기준");
    lines.push("운송 및 현장 설치비 별도");
    return lines;
  }

  /** 상세 화면용 표 [항목, 금액] — 공급가액과 부가세 포함 금액을 모두 보여 줍니다 */
  function rows(product) {
    var pr = of(product);
    if (!pr.known) return [["본체 가격", "가격 상담"]];
    var suffix = pr.isFrom ? "부터" : "";
    var r = [];
    if (pr.supply != null) r.push(["공급가액", won(pr.supply) + suffix]);
    if (pr.vatAmount != null) r.push(["부가세 (10%)", won(pr.vatAmount)]);
    if (pr.total != null) r.push(["부가세 포함 본체 가격", won(pr.total) + suffix]);
    else r.push(["부가세", "상담 시 안내"]);
    return r;
  }

  /** 선택 옵션 하나의 금액 상태: {priced, amount, label} */
  function optionCost(o) {
    var c = (o && o.cost) || {};
    if (c.type === "extra" && num(c.amount) != null) return { priced: true, amount: c.amount, label: "추가 " + won(c.amount) };
    if (c.type === "extra") return { priced: false, amount: null, label: "추가 비용 있음 · 금액 상담" };
    if (c.type === "quote") return { priced: false, amount: null, label: "별도 견적" };
    return { priced: false, amount: null, label: "비용 상담" };
  }

  GD.price = {
    VAT_RATE: VAT_RATE,
    won: won,
    manwon: manwon,
    of: of,
    headline: headline,
    notes: notes,
    rows: rows,
    optionCost: optionCost,
    /** 두 제품의 부가세 포함 가격 차이 (둘 다 계산 가능할 때만) */
    diff: function (a, b) {
      var pa = of(a), pb = of(b);
      if (pa.total == null || pb.total == null || pa.isFrom || pb.isFrom) return null;
      return pb.total - pa.total;
    },
  };

  /* ───────── 옵션 선택과 예상 금액 (화면과 분리된 계산) ───────── */

  GD.quote = {
    /** 선택 상태 만들기: { slug, selected: { 옵션번호: true } } */
    create: function (product) {
      return { slug: product.slug, selected: {} };
    },
    toggle: function (state, index, on) {
      var next = { slug: state.slug, selected: {} };
      Object.keys(state.selected).forEach(function (k) {
        next.selected[k] = state.selected[k];
      });
      if (on == null) on = !next.selected[index];
      if (on) next.selected[index] = true;
      else delete next.selected[index];
      return next;
    },
    reset: function (state) {
      return { slug: state.slug, selected: {} };
    },
    /**
     * 계산 결과
     * base: 본체 공급가(또는 부가세 포함가) / priced: 금액이 확정된 선택 옵션 / consult: 금액 미정 선택 옵션
     * vatMode: "excluded" | "included" | null — null 이면 부가세를 계산하지 않음
     */
    compute: function (product, state) {
      var pr = of(product);
      var opts = (product.options || []).filter(function (o) {
        return o && o.name;
      });
      var priced = [], consult = [];
      opts.forEach(function (o, i) {
        if (!state.selected[i]) return;
        var c = optionCost(o);
        if (c.priced) priced.push({ index: i, name: o.name, range: o.range || null, amount: c.amount });
        else consult.push({ index: i, name: o.name, range: o.range || null, label: c.label });
      });
      var optionSum = priced.reduce(function (s, o) {
        return s + o.amount;
      }, 0);
      var result = {
        known: pr.known && !pr.isFrom,
        isFrom: pr.isFrom,
        vatMode: pr.vat,
        priced: priced,
        consult: consult,
        optionSum: optionSum,
        supply: null,
        vatAmount: null,
        total: null,
      };
      if (!pr.known) return result;
      if (pr.vat === "excluded") {
        result.supply = pr.supply + optionSum;
        result.vatAmount = Math.round(result.supply * VAT_RATE);
        result.total = result.supply + result.vatAmount;
      } else if (pr.vat === "included") {
        result.total = pr.total + optionSum;
      } else {
        result.supply = pr.supply + optionSum;
      }
      return result;
    },
    /** 복사용 글 */
    summaryText: function (product, r) {
      var lines = ["[광덕건업 상담 요청] " + product.name];
      lines.push("본체: " + headline(product) + " (" + notes(product)[0] + ")");
      if (r.priced.length) {
        lines.push("선택 옵션:");
        r.priced.forEach(function (o) {
          lines.push(" - " + o.name + (o.range ? " (" + o.range + ")" : "") + " " + won(o.amount));
        });
      }
      if (r.consult.length) {
        lines.push("금액 상담이 필요한 옵션:");
        r.consult.forEach(function (o) {
          lines.push(" - " + o.name + (o.range ? " (" + o.range + ")" : ""));
        });
      }
      if (r.total != null) lines.push("예상 제품 금액(부가세 포함): " + won(r.total));
      else if (r.supply != null) lines.push("예상 제품 금액(부가세 별도 확인 필요): " + won(r.supply));
      lines.push("※ 운송·설치 및 현장공사 비용 제외, 최종 금액은 상담 후 확정");
      return lines.join("\n");
    },
  };
})();
