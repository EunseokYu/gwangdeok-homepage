/**
 * 메뉴와 브랜드 문구 — 머리글·바닥글·메인 페이지·회사 안내가 이 파일을 함께 씁니다.
 * 주소(href)는 사이트 맨 위 폴더 기준입니다. 예: "products.html"
 *
 * 메뉴 항목에 when 값을 적으면 조건에 맞을 때만 보입니다.
 *   when: "realCases"  실제 시공 사례(isExample 이 false)가 1개 이상일 때만
 *   when: "workshop"   제작 현장 사진(GD.workshopPhotos)이 1장 이상일 때만
 *   → 내용이 없는 빈 페이지로 연결되지 않게 하기 위한 장치입니다.
 */
window.GD = window.GD || {};

/* 제품 분류(이름·규모·설명)는 data/categories.js 에 있습니다. */

GD.nav = {
  /**
   * 상단 메뉴. children 이 있으면 PC 에서는 펼침 메뉴, 휴대폰 전체 메뉴에서는 제목 아래 목록으로 보입니다.
   * key 는 현재 페이지 표시용 (각 HTML 의 <body data-nav="..."> 값과 같음)
   */
  main: [
    {
      label: "주택·쉼터",
      key: "products",
      children: [
        { label: "이동식주택", href: "products.html?category=mobile-home" },
        { label: "농촌체류형 쉼터", href: "products.html?category=shelter" },
        { label: "농막", href: "products.html?category=farm-hut" },
        { label: "모델 비교하기", href: "compare.html" },
      ],
    },
    {
      label: "컨테이너·중고",
      children: [
        { label: "컨테이너", href: "products.html?category=container" },
        { label: "매입·수리 문의", href: "process.html#faq-container-purchase" },
      ],
    },
    { label: "시공 사례", href: "cases.html", key: "cases", when: "realCases" },
    {
      label: "주택 가이드",
      key: "process",
      children: [
        { label: "비용 안내", href: "process.html#cost" },
        { label: "제작·설치 과정", href: "process.html#steps" },
        { label: "설치 전 준비사항", href: "process.html#prepare" },
        { label: "자주 묻는 질문", href: "process.html#process-faq" },
      ],
    },
    {
      label: "광덕건업",
      key: "about",
      children: [
        { label: "브랜드 철학", href: "about.html#philosophy" },
        { label: "회사 안내", href: "about.html#business" },
        { label: "제작 공장", href: "about.html#workshop", when: "workshop" },
        { label: "오시는 길", href: "about.html#location" },
      ],
    },
  ],
  /** 머리글 오른쪽 ‘상담하기’ 버튼이 이동할 곳 */
  consult: { label: "상담하기", href: "about.html#location" },
  /** 바닥글 링크 */
  footer: [
    { label: "주택·쉼터", href: "products.html" },
    { label: "모델 비교하기", href: "compare.html" },
    { label: "시공 사례", href: "cases.html", when: "realCases" },
    { label: "주택 가이드", href: "process.html" },
    { label: "회사 안내", href: "about.html" },
    { label: "오시는 길", href: "about.html#location" },
  ],
};

/**
 * 브랜드 문구 — 메인 페이지 ‘광덕건업이 생각하는 좋은 집’과 회사 안내 ‘브랜드 철학’이 함께 씁니다.
 * ⚠️ 회사가 지향하는 방향입니다. 현재 판매 제품의 사양·성능처럼 쓰지 않습니다.
 */
GD.brand = {
  slogan: "집을 짓다, 쉼을 짓다.",
  /** 메인 페이지 세 가지 생각 */
  principles: [
    {
      title: "차경(借景)",
      subtitle: "풍경을 빌리다.",
      body: "풍경도 집의 일부입니다. 거실에 앉았을 때 어떤 풍경이 보이는지, 아침 햇살은 어디로 들어오는지 살핍니다. 집 안에서도 계절의 변화를 가까이 느낄 수 있도록 창의 위치와 크기를 정합니다.",
    },
    {
      title: "여백의 미(餘白之美)",
      subtitle: "비워냄으로 공간의 깊이를 더하다.",
      body: "같은 열 평이라도 어떻게 구성하느냐에 따라 느껴지는 넓이는 달라집니다. 생활에 꼭 필요한 것들을 알맞은 자리에 두고, 불필요한 벽과 장식을 덜어내어 작은 집에도 여유를 남깁니다.",
    },
    {
      title: "교감(交感)",
      subtitle: "자연과 더불어 살아가다.",
      body: "전원생활의 즐거움은 집 밖에도 있습니다. 아침에는 테라스에서 커피를 마시고, 비가 오는 날에는 처마 아래에서 빗소리를 듣습니다. 집 안의 편안함이 마당까지 이어지도록 공간을 만듭니다.",
    },
  ],
  /** 회사 안내 ‘브랜드 철학’ 본문 — 문단마다 한 줄씩 */
  philosophy: [
    "우리는 집의 크기보다 그 안에서 보내는 시간을 생각합니다.",
    "아침이면 창을 통해 들어오는 햇살과 계절마다 달라지는 바깥의 풍경, 잠시 걸터앉아 바람을 느낄 수 있는 마루.",
    "작은 집에서도 충분히 누릴 수 있는 일상의 여유를 고민합니다.",
    "그래서 창의 위치와 크기, 공간의 연결과 쓰임, 집이 놓일 주변 환경을 중요하게 생각합니다.",
    "불필요한 것은 덜어내고, 오래 머물고 싶은 공간에 필요한 것들을 하나씩 채워갑니다.",
    "그렇게 그려온 생활이 현실적인 선택이 될 수 있도록, 광덕건업은 제작부터 현장 설치까지 함께합니다.",
  ],
};

/**
 * 제작 현장 사진 — 공장·골조·단열·마감·운송·설치 사진을 여기에 넣으면
 * 메인 ‘한 채의 집이 완성되기까지’와 회사 안내 ‘제작 현장’에 자동으로 나타납니다.
 * 형식: { src: "images/workshop/frame-01.webp", alt: "각관 골조를 용접하는 모습", width: 1600, height: 1067, step: "제작", caption: "골조 제작" }
 *   step 에는 data/process.js 의 단계 이름(상담·현장 확인·제작·운송·설치)을 적으면 그 단계 옆에 보입니다.
 * 실제 광덕건업 현장 사진만 넣습니다. (다른 회사 사진·생성 이미지 금지)
 */
GD.workshopPhotos = [];

/**
 * 제품 비교 화면의 항목 — 모두 data/products.js 의 값에서 가져옵니다. (항목 순서를 바꾸거나 빼도 됩니다)
 *   from: "price"       부가세 포함 본체 가격
 *   from: "priceDiff"   첫 번째 제품과의 가격 차이
 *   from: "keySpec"     카드 핵심 사양(keySpecs)에서 label 이 같은 값
 *   from: "size"        size.<key>.value
 *   from: "rooms"       공간 구성(rooms) 이름 목록
 *   from: "hasRoom"     공간 구성에 그 이름이 있으면 ‘있음’
 *   from: "spec"        기본 사양(specGroups)에서 label 이 같은 값
 *   from: "field"       제품의 그 칸 값 (예: stairs)
 *   from: "fitsFor"     추천 고객 (lifestyle.fitsFor)
 * 값이 없으면 추측하지 않고 ‘상담 시 안내’로 보입니다.
 */
GD.compareRows = [
  { label: "본체 가격 (부가세 포함)", from: "price" },
  { label: "가격 차이", from: "priceDiff" },
  { label: "규모", from: "keySpec", key: "규모" },
  { label: "다락", from: "size", key: "loft" },
  { label: "공간 구성", from: "rooms" },
  { label: "독립된 방", from: "hasRoom", key: "방" },
  { label: "거실", from: "hasRoom", key: "거실" },
  { label: "주방", from: "hasRoom", key: "주방" },
  { label: "화장실", from: "hasRoom", key: "화장실" },
  { label: "계단", from: "field", key: "stairs" },
  { label: "난방", from: "spec", key: "난방" },
  { label: "실내 마감", from: "spec", key: "실내" },
  { label: "추천 고객", from: "fitsFor" },
];
