/**
 * 제품 데이터 — 제품 목록, 제품 카드, 제품 상세, 가격·사양 안내가 모두 이 파일 하나를 씁니다.
 *
 * ★ 관리자 페이지(admin.html)에서 고치는 것을 권합니다. 저장하면 이 파일이 통째로 다시 만들어집니다.
 *   직접 고칠 때는 형식(큰따옴표 "", 쉼표, 괄호)을 지켜 주세요. 형식이 틀리면 제품이 화면에 나오지 않습니다.
 *
 * ■ 값을 모를 때는 null 로 둡니다. 화면에는 ‘상담 시 안내’ 또는 ‘회사 확인 필요’로 보입니다.
 *   모르는 항목을 ‘포함’이나 ‘별도’로 추측해 적지 마세요.
 * ■ 공개 전에 check.html 을 열면 비어 있거나 서로 맞지 않는 항목을 한눈에 볼 수 있습니다.
 *
 * ── 칸 설명 ───────────────────────────────────────────────
 * slug          주소에 쓰는 영문 이름. products/<slug>.html 파일 이름과 같아야 합니다.
 * category      "mobile-home"(이동식주택) / "shelter"(농촌체류형 쉼터) / "farm-hut"(농막) / "container"(컨테이너)
 * name          제품 이름. 정식 모델명이 없으면 구성으로 부릅니다. 예: "방 1개와 거실형"
 * availability  "on-sale"(판매 중) / "discontinued"(판매 종료) / null(확인 전)
 * summary       제품 카드의 한 줄 설명
 * tagline       상세 페이지 대표 사진 아래 큰 글씨 한 문장 (어떤 생활에 어울리는 집인지)
 * shortDescription  그 아래 짧은 소개 2~3문장 (약 80~140자)
 * layoutSummary 공간 구성 요약. 예: "방 1 · 거실 · 주방 · 욕실"
 * images[]      사진 { src, alt, width, height, space(공간 이름), caption(설명), optionsShown(사진에 들어간 옵션 이름), isDesignExample, isAiGenerated }
 *               isDesignExample: 실제 제품 사진이 아님(시안·연출)  /  isAiGenerated: 실제 제품을 참고한 AI 재현 이미지 — 두 값은 서로 따로 씁니다
 *               space 예: 외관·거실·주방·침실·화장실·다락·마감 (갤러리 분류 버튼으로 쓰임)
 * lifestyle     { headline(생활상의 장점 한 문장), fitsFor(추천 고객 목록), layoutPoints[{layout, benefit}], otherPlanHint, intro }
 *               intro 는 shortDescription 이 없을 때 짧은 소개로 쓰입니다. fitsFor 는 상세·비교 화면의 ‘추천 고객’에 쓰입니다.
 * stairs        계단 안내 (예: "없음 (단층)"). 모르면 null — 비교 화면에 ‘상담 시 안내’로 보입니다
 * floorPlan     평면도 이미지 (없으면 null — 임의로 그린 도면을 넣지 마세요)
 * size          { exterior, interior, loft, deck } 각각 { value, basis(산정 기준) } 또는 null. 다락·데크는 실내 면적에 합치지 않습니다.
 * rooms[]       공간별 구성 { name, note }
 * keySpecs[]    제품 카드에 함께 보일 핵심 사양 { label, value }
 * specGroups[]  기본 사양 { group, items[{ label, value, hint(용어 풀이) }] }
 * options[]     선택 옵션 { name, range, vsBase, cost{ type: "extra"/"quote"/null, amount }, schedule: "affects"/"none"/null }
 * customization { base(기본 제공), custom(검토가 필요한 개별 변경) }
 * price         { kind: "consult"/"fixed"/"from", amount, vat: "included"/"excluded"/null, appliesTo }
 * costScope[]   가격 포함 범위 { item, status: "included"/"excluded"/null }
 * schedule      { productionNote, siteNote }  (‘빠르면 제작 2주’ 같은 문구는 조건과 함께, 회사 확인 후에만)
 * relatedCaseSlugs  관련 시공 사례의 slug 목록
 * isExample     개발용 예시 데이터이면 true — 고객 화면(목록·메인·비교)에서는 빠지고, 관리자·check.html 에서만 보입니다
 */
window.GD = window.GD || {};

GD.products = [
  {
    "slug": "mobile-home-example",
    "category": "mobile-home",
    "name": "방 1개와 거실형 (예시)",
    "availability": null,
    "summary": "침실과 거실을 나눈 구성 (예시)",
    "tagline": "쉬는 곳은 아늑하게, 머무는 곳은 여유롭게. (예시 문구)",
    "shortDescription": "주말에 머물거나 한두 분이 지내기 좋은 구성입니다. 침실을 거실 반대쪽에 두어 손님이 와도 쉬는 공간이 나뉩니다. (예시 문구)",
    "layoutSummary": "방 1 · 거실 · 주방 · 욕실",
    "images": [
      {
        "src": "images/design-examples/hero-mobile-home.jpg",
        "alt": "흰 벽과 짙은 회색 하부, 나무 기둥 현관과 데크가 있는 단층 이동식주택 디자인 예시 이미지",
        "width": 1116,
        "height": 494,
        "space": "외관",
        "caption": "현관 앞에 데크를 두어 신발을 벗고 들어가기 전 짐을 내려놓을 수 있습니다. (예시 설명)",
        "optionsShown": [
          "데크"
        ],
        "isDesignExample": true
      },
      {
        "src": "images/design-examples/product-mobile-home.jpg",
        "alt": "짙은 회색 외벽에 창문 두 개와 출입문이 있는 단층 이동식주택 디자인 예시 이미지",
        "width": 900,
        "height": 459,
        "space": "외관",
        "caption": "기본 외장 상태의 옆모습입니다. (예시 설명)",
        "optionsShown": [],
        "isDesignExample": true
      },
      {
        "src": "images/products/example-living.jpg",
        "alt": "거실 사진 자리 (예시)",
        "width": 1600,
        "height": 1067,
        "space": "거실",
        "caption": "큰 창 쪽에 거실을 두어 낮에는 조명 없이도 밝게 지낼 수 있습니다. (예시 설명)",
        "optionsShown": []
      },
      {
        "src": "images/products/example-kitchen.jpg",
        "alt": "주방 사진 자리 (예시)",
        "width": 1600,
        "height": 1067,
        "space": "주방",
        "caption": "싱크대와 수납장을 한쪽 벽에 모아 동선이 짧습니다. (예시 설명)",
        "optionsShown": []
      },
      {
        "src": "images/products/example-bedroom.jpg",
        "alt": "침실 사진 자리 (예시)",
        "width": 1600,
        "height": 1067,
        "space": "침실",
        "caption": "거실 반대쪽 끝에 두어 손님이 와도 쉬는 공간이 나뉩니다. (예시 설명)",
        "optionsShown": []
      },
      {
        "src": "images/products/example-bathroom.jpg",
        "alt": "욕실 사진 자리 (예시)",
        "width": 1600,
        "height": 1067,
        "space": "욕실",
        "caption": "샤워 공간과 세면대를 함께 둔 욕실입니다. (예시 설명)",
        "optionsShown": []
      }
    ],
    "lifestyle": {
      "fitsFor": [
        "주말마다 머무는 세컨하우스 (예시)",
        "텃밭 가까이에서 지내는 공간 (예시)",
        "한두 분이 생활하는 작은 집 (예시)"
      ],
      "layoutPoints": [
        {
          "layout": "현관 바로 옆에 주방",
          "benefit": "들고 온 장바구니와 짐을 바로 정리할 수 있습니다. (예시)"
        },
        {
          "layout": "침실을 거실 반대쪽 끝에 배치",
          "benefit": "손님이 와도 쉬는 공간이 분리됩니다. (예시)"
        },
        {
          "layout": "욕실을 침실과 거실 사이에 배치",
          "benefit": "어느 방에서도 가깝게 오갈 수 있습니다. (예시)"
        }
      ],
      "otherPlanHint": "방이 두 개 필요하시거나 여럿이 함께 지내신다면 다른 평면이 더 맞을 수 있습니다. 상담할 때 함께 보세요. (예시)"
    },
    "floorPlan": null,
    "size": {
      "exterior": {
        "value": "가로 ○m × 세로 ○m × 높이 ○m (예시)",
        "basis": "외벽 바깥 기준, 지붕 돌출부 포함 여부 확인 필요"
      },
      "interior": {
        "value": "약 ○㎡ (예시)",
        "basis": "벽 안쪽 바닥 면적 기준"
      },
      "loft": null,
      "deck": {
        "value": "약 ○㎡ (예시)",
        "basis": "선택 옵션. 실내 면적에 포함하지 않음"
      }
    },
    "rooms": [
      {
        "name": "거실",
        "note": "창 쪽 생활 공간 (예시)"
      },
      {
        "name": "주방",
        "note": "현관 옆, 한쪽 벽 배치 (예시)"
      },
      {
        "name": "침실",
        "note": "거실 반대쪽 끝 (예시)"
      },
      {
        "name": "욕실",
        "note": "샤워·세면·변기 (예시)"
      }
    ],
    "keySpecs": [],
    "specGroups": [
      {
        "group": "구조·골조",
        "items": [
          {
            "label": "구조",
            "value": "예시 — 회사 확인 후 기재",
            "hint": "집의 뼈대가 되는 기둥과 보"
          }
        ]
      },
      {
        "group": "지붕·외장",
        "items": [
          {
            "label": "지붕",
            "value": "예시 — 회사 확인 후 기재"
          },
          {
            "label": "외장재",
            "value": "예시 — 회사 확인 후 기재",
            "hint": "바깥벽을 덮는 마감 재료"
          }
        ]
      },
      {
        "group": "단열·방수",
        "items": [
          {
            "label": "단열재",
            "value": "예시 — 회사 확인 후 기재",
            "hint": "벽·지붕 안에 넣어 바깥 온도가 덜 전해지게 하는 재료"
          },
          {
            "label": "방수",
            "value": null,
            "hint": "빗물이 지붕·벽 안으로 스며들지 않게 하는 처리"
          }
        ]
      },
      {
        "group": "창호·현관",
        "items": [
          {
            "label": "창호",
            "value": "예시 — 회사 확인 후 기재",
            "hint": "창틀과 유리를 함께 부르는 말"
          },
          {
            "label": "현관문",
            "value": null
          }
        ]
      },
      {
        "group": "바닥·벽·천장",
        "items": [
          {
            "label": "바닥",
            "value": null
          },
          {
            "label": "벽·천장",
            "value": null
          }
        ]
      },
      {
        "group": "주방·욕실",
        "items": [
          {
            "label": "주방",
            "value": null
          },
          {
            "label": "욕실",
            "value": null
          }
        ]
      },
      {
        "group": "전기·급배수·냉난방",
        "items": [
          {
            "label": "전기",
            "value": null
          },
          {
            "label": "급배수",
            "value": null,
            "hint": "깨끗한 물을 들이고 쓴 물을 내보내는 배관"
          },
          {
            "label": "냉난방",
            "value": null
          }
        ]
      }
    ],
    "options": [
      {
        "name": "데크",
        "range": "현관 앞 크기 협의 (예시)",
        "vsBase": "기본 구성에는 데크가 없습니다. (예시)",
        "cost": {
          "type": "quote",
          "amount": null
        },
        "schedule": "affects"
      },
      {
        "name": "창 크기·위치 조정",
        "range": "구조에 영향이 없는 범위 (예시)",
        "vsBase": "기본 평면의 창 위치를 바꿉니다. (예시)",
        "cost": {
          "type": null,
          "amount": null
        },
        "schedule": null
      }
    ],
    "customization": {
      "base": [
        "평면도와 기본 사양에 적힌 구성",
        "기본 사양 표의 자재와 설비"
      ],
      "custom": [
        "방 개수·벽 위치처럼 구조와 배치를 바꾸는 요청",
        "목록에 없는 자재·설비로 바꾸는 요청"
      ]
    },
    "price": {
      "kind": "consult",
      "amount": null,
      "vat": null,
      "appliesTo": "기본 사양 기준 (예시)"
    },
    "costScope": [
      {
        "item": "선택 옵션",
        "status": null
      },
      {
        "item": "운송",
        "status": null
      },
      {
        "item": "장비(크레인 등)",
        "status": null
      },
      {
        "item": "현장 설치",
        "status": null
      },
      {
        "item": "기초·토목 공사",
        "status": null
      },
      {
        "item": "전기·급배수 연결",
        "status": null
      }
    ],
    "schedule": {
      "productionNote": null,
      "siteNote": "설치할 곳의 진입로, 기초를 놓을 자리, 전기·물 연결 여건을 상담할 때 함께 확인합니다."
    },
    "relatedCaseSlugs": [
      "example-case-1",
      "example-case-2"
    ],
    "isExample": true
  },
  {
    "slug": "shelter-single-10",
    "category": "shelter",
    "name": "10평 단층형 쉼터",
    "availability": "on-sale",
    "summary": "한 층에 담은 편안하고 실용적인 생활.",
    "tagline": "작지만 충분한, 자연 곁의 생활 공간.",
    "shortDescription": "거실과 주방, 화장실을 한 층에 구성한 실용적인 농촌체류형 쉼터입니다. 계단을 오르내릴 필요 없는 편리한 동선과 편백나무로 마감한 아늑한 실내를 갖추었습니다. 농촌에서의 여유로운 체류와 휴식을 위한 공간입니다.",
    "layoutSummary": "약 10평 단층 · 거실 · 주방 · 화장실",
    "images": [
      {
        "src": "images/products/shelter-single-10.webp",
        "alt": "검은색 금속 지붕 아래 나무 무늬 외벽과 흰색 외벽, 붉은색 어닝, 검은색 난간을 두른 나무 데크가 있는 10평 단층형 쉼터 외관 (AI 재현 이미지)",
        "width": 1448,
        "height": 1086,
        "space": "외관",
        "caption": "실제 제품을 참고한 AI 재현 이미지입니다. 데크 및 어닝 등 선택 사양이 포함된 연출 이미지입니다.",
        "optionsShown": [
          "데크",
          "어닝"
        ],
        "isDesignExample": true,
        "isAiGenerated": true
      }
    ],
    "lifestyle": {
      "fitsFor": [
        "계단을 오르내리지 않고 한 층에서 지내고 싶은 분",
        "주말 체류와 휴식을 위한 실용적인 쉼터를 찾는 분"
      ],
      "layoutPoints": [],
      "otherPlanHint": null,
      "headline": "계단 없이, 한 층에서 누리는 편안한 생활."
    },
    "floorPlan": null,
    "size": {
      "exterior": null,
      "interior": null,
      "loft": null,
      "deck": null
    },
    "rooms": [
      {
        "name": "거실",
        "note": null
      },
      {
        "name": "주방",
        "note": null
      },
      {
        "name": "화장실",
        "note": null
      }
    ],
    "keySpecs": [
      {
        "label": "규모",
        "value": "약 10평 · 단층"
      },
      {
        "label": "난방",
        "value": "전기온돌난방"
      },
      {
        "label": "실내",
        "value": "편백나무 마감"
      }
    ],
    "specGroups": [
      {
        "group": "구조·골조",
        "items": [
          {
            "label": "구조",
            "value": "경량철골구조",
            "hint": "얇은 강판을 접어 만든 철골로 세운 집의 뼈대"
          }
        ]
      },
      {
        "group": "지붕·외장",
        "items": [
          {
            "label": "지붕",
            "value": "징크패널",
            "hint": "아연 합금 금속판으로 만든 지붕재"
          },
          {
            "label": "외벽",
            "value": "합성 M블럭 사이딩, 메탈사이딩",
            "hint": "바깥벽을 덮는 마감 재료"
          }
        ]
      },
      {
        "group": "단열",
        "items": [
          {
            "label": "단열",
            "value": "우레탄폼 단열 시공 (지붕·바닥·벽체 등 6면)",
            "hint": "벽·지붕 안에 넣어 바깥 온도가 덜 전해지게 하는 재료"
          }
        ]
      },
      {
        "group": "창호",
        "items": [
          {
            "label": "유리",
            "value": "이중 페어유리 · 아르곤가스 · 로이코팅",
            "hint": "유리 두 장 사이에 가스를 채우고, 열이 덜 빠져나가도록 얇은 금속막을 입힌 유리"
          }
        ]
      },
      {
        "group": "실내 마감",
        "items": [
          {
            "label": "실내",
            "value": "편백나무 루바 마감",
            "hint": "가늘고 긴 나무판을 이어 붙인 마감"
          },
          {
            "label": "바닥",
            "value": "모노륨 바닥 마감",
            "hint": "두루마리 형태의 비닐 바닥재"
          }
        ]
      },
      {
        "group": "난방",
        "items": [
          {
            "label": "난방",
            "value": "전기온돌난방",
            "hint": "바닥에 전기 발열체를 깔아 데우는 난방"
          }
        ]
      },
      {
        "group": "욕실",
        "items": [
          {
            "label": "위생기구",
            "value": "세면기, 변기, 샤워기"
          },
          {
            "label": "온수기",
            "value": "50L 전기온수기"
          }
        ]
      },
      {
        "group": "주방·전기·급배수",
        "items": [
          {
            "label": "주방 설비",
            "value": null
          },
          {
            "label": "전기",
            "value": null
          },
          {
            "label": "급배수",
            "value": null,
            "hint": "깨끗한 물을 들이고 쓴 물을 내보내는 배관"
          }
        ]
      }
    ],
    "options": [
      {
        "name": "데크",
        "range": null,
        "vsBase": "가격과 본체 포함 여부는 상담 시 안내합니다.",
        "cost": {
          "type": null,
          "amount": null
        },
        "schedule": null
      },
      {
        "name": "정화조 배관",
        "range": null,
        "vsBase": null,
        "cost": {
          "type": "extra",
          "amount": 2800000
        },
        "schedule": null
      },
      {
        "name": "골재",
        "range": "15t, 2차",
        "vsBase": null,
        "cost": {
          "type": "extra",
          "amount": 760000
        },
        "schedule": null
      },
      {
        "name": "외부 수도관",
        "range": null,
        "vsBase": null,
        "cost": {
          "type": "extra",
          "amount": 700000
        },
        "schedule": null
      },
      {
        "name": "어닝",
        "range": "7m",
        "vsBase": null,
        "cost": {
          "type": "extra",
          "amount": 1000000
        },
        "schedule": null
      },
      {
        "name": "운반 및 설치",
        "range": null,
        "vsBase": null,
        "cost": {
          "type": "extra",
          "amount": 1500000
        },
        "schedule": null
      }
    ],
    "customization": null,
    "price": {
      "kind": "fixed",
      "amount": 30000000,
      "vat": "excluded",
      "appliesTo": "본체 기준 (부가세 포함 33,000,000원)"
    },
    "costScope": [
      {
        "item": "선택 옵션",
        "status": "excluded"
      },
      {
        "item": "운송",
        "status": "excluded"
      },
      {
        "item": "현장 설치",
        "status": "excluded"
      },
      {
        "item": "장비(크레인 등)",
        "status": null
      },
      {
        "item": "기초·토목 공사",
        "status": null
      },
      {
        "item": "전기·급배수 연결",
        "status": null
      }
    ],
    "schedule": {
      "productionNote": null,
      "siteNote": "제품 가격과 선택 사양 금액은 모두 부가세 별도입니다. 설치 장소의 진입로·거리·기초·전기·급배수 여건에 따라 추가 비용이 발생할 수 있습니다. 농지법령에 따른 면적·입지·안전 기준이 있어, 설치 예정 토지에서 가능한지 상담할 때 함께 확인합니다."
    },
    "relatedCaseSlugs": [],
    "isExample": false,
    "stairs": "없음 (단층)"
  },
  {
    "slug": "shelter-loft-10",
    "category": "shelter",
    "name": "10평 복층형 쉼터",
    "availability": "on-sale",
    "summary": "다락을 더해 한층 여유로워진 생활 공간.",
    "tagline": "작은 집 안에 담은 더 넓은 여유.",
    "shortDescription": "독립된 방과 거실, 주방, 화장실에 약 3평의 다락 공간을 더한 복층형 쉼터입니다. 한정된 면적을 효율적으로 활용할 수 있도록 구성했으며, 편백나무로 마감한 실내가 따뜻하고 아늑한 분위기를 만들어 줍니다.",
    "layoutSummary": "1층 약 10평 + 다락 약 3평 · 방 1 · 거실 · 주방 · 화장실",
    "images": [
      {
        "src": "images/products/shelter-loft-10.webp",
        "alt": "높은 다락 지붕과 상부 창호, 흰색 외벽과 나무 무늬 외벽, 붉은색 어닝, 계단이 달린 나무 데크가 있는 10평 복층형 쉼터 외관 (AI 재현 이미지)",
        "width": 1448,
        "height": 1086,
        "space": "외관",
        "caption": "실제 제품을 참고한 AI 재현 이미지입니다. 데크 및 어닝 등 선택 사양이 포함된 연출 이미지입니다.",
        "optionsShown": [
          "데크",
          "어닝"
        ],
        "isDesignExample": true,
        "isAiGenerated": true
      }
    ],
    "lifestyle": {
      "fitsFor": [
        "거실과 따로 쓰는 방이 필요한 분",
        "같은 면적에 다락 공간을 더해 쓰고 싶은 분"
      ],
      "layoutPoints": [],
      "otherPlanHint": null,
      "headline": "함께하는 시간과 혼자만의 공간을 모두 담다."
    },
    "floorPlan": null,
    "size": {
      "exterior": {
        "value": "3.5m × 9.4m",
        "basis": "회사 사양표 기준 (높이·지붕 돌출부 포함 여부 확인 필요)"
      },
      "interior": null,
      "loft": {
        "value": "약 3평",
        "basis": "1층 면적에 합산하지 않음"
      },
      "deck": {
        "value": "약 4.3평",
        "basis": "선택 옵션 (방부목 데크). 실내 면적에 포함하지 않음"
      }
    },
    "rooms": [
      {
        "name": "거실",
        "note": null
      },
      {
        "name": "방",
        "note": "독립된 방"
      },
      {
        "name": "주방",
        "note": null
      },
      {
        "name": "화장실",
        "note": null
      },
      {
        "name": "다락",
        "note": "약 3평"
      }
    ],
    "keySpecs": [
      {
        "label": "규모",
        "value": "1층 약 10평 + 다락 약 3평"
      },
      {
        "label": "난방",
        "value": "전기온돌난방"
      },
      {
        "label": "실내",
        "value": "편백나무 마감"
      }
    ],
    "specGroups": [
      {
        "group": "구조·골조",
        "items": [
          {
            "label": "구조",
            "value": "경량철골구조",
            "hint": "얇은 강판을 접어 만든 철골로 세운 집의 뼈대"
          }
        ]
      },
      {
        "group": "지붕·외장",
        "items": [
          {
            "label": "지붕",
            "value": "징크패널",
            "hint": "아연 합금 금속판으로 만든 지붕재"
          },
          {
            "label": "외벽",
            "value": "합성 M블럭 사이딩, 메탈사이딩",
            "hint": "바깥벽을 덮는 마감 재료"
          }
        ]
      },
      {
        "group": "단열",
        "items": [
          {
            "label": "단열",
            "value": "우레탄폼 단열 시공 (지붕·바닥·벽체 등 6면)",
            "hint": "벽·지붕 안에 넣어 바깥 온도가 덜 전해지게 하는 재료"
          }
        ]
      },
      {
        "group": "창호",
        "items": [
          {
            "label": "유리",
            "value": "이중 페어유리 · 아르곤가스 · 로이코팅 · 블루반사필름",
            "hint": "유리 두 장 사이에 가스를 채우고, 열이 덜 빠져나가도록 얇은 금속막을 입힌 유리"
          }
        ]
      },
      {
        "group": "실내 마감",
        "items": [
          {
            "label": "실내",
            "value": "편백나무 루바 마감",
            "hint": "가늘고 긴 나무판을 이어 붙인 마감"
          },
          {
            "label": "바닥",
            "value": "모노륨 바닥 마감",
            "hint": "두루마리 형태의 비닐 바닥재"
          }
        ]
      },
      {
        "group": "난방",
        "items": [
          {
            "label": "난방",
            "value": "전기온돌난방",
            "hint": "바닥에 전기 발열체를 깔아 데우는 난방"
          }
        ]
      },
      {
        "group": "욕실",
        "items": [
          {
            "label": "위생기구",
            "value": "세면기, 변기"
          },
          {
            "label": "온수기",
            "value": "50L 전기온수기"
          },
          {
            "label": "마감",
            "value": "타일 시공"
          }
        ]
      },
      {
        "group": "주방·전기·급배수",
        "items": [
          {
            "label": "주방 설비",
            "value": null
          },
          {
            "label": "전기",
            "value": null
          },
          {
            "label": "급배수",
            "value": null,
            "hint": "깨끗한 물을 들이고 쓴 물을 내보내는 배관"
          }
        ]
      }
    ],
    "options": [
      {
        "name": "데크",
        "range": "방부목, 약 4.3평",
        "vsBase": null,
        "cost": {
          "type": "extra",
          "amount": 2500000
        },
        "schedule": null
      },
      {
        "name": "정화조 배관",
        "range": null,
        "vsBase": null,
        "cost": {
          "type": "extra",
          "amount": 2800000
        },
        "schedule": null
      },
      {
        "name": "골재",
        "range": "15t, 2차",
        "vsBase": null,
        "cost": {
          "type": "extra",
          "amount": 760000
        },
        "schedule": null
      },
      {
        "name": "외부 수도관",
        "range": null,
        "vsBase": null,
        "cost": {
          "type": "extra",
          "amount": 700000
        },
        "schedule": null
      },
      {
        "name": "어닝",
        "range": "7m",
        "vsBase": null,
        "cost": {
          "type": "extra",
          "amount": 1000000
        },
        "schedule": null
      },
      {
        "name": "운반 및 설치",
        "range": null,
        "vsBase": null,
        "cost": {
          "type": "extra",
          "amount": 1500000
        },
        "schedule": null
      }
    ],
    "customization": null,
    "price": {
      "kind": "fixed",
      "amount": 36000000,
      "vat": "excluded",
      "appliesTo": "본체 기준 (부가세 포함 39,600,000원)"
    },
    "costScope": [
      {
        "item": "선택 옵션",
        "status": "excluded"
      },
      {
        "item": "운송",
        "status": "excluded"
      },
      {
        "item": "현장 설치",
        "status": "excluded"
      },
      {
        "item": "장비(크레인 등)",
        "status": null
      },
      {
        "item": "기초·토목 공사",
        "status": null
      },
      {
        "item": "전기·급배수 연결",
        "status": null
      }
    ],
    "schedule": {
      "productionNote": null,
      "siteNote": "제품 가격과 선택 사양 금액은 모두 부가세 별도입니다. 설치 장소의 진입로·거리·기초·전기·급배수 여건에 따라 추가 비용이 발생할 수 있습니다. 농지법령에 따른 면적·입지·안전 기준이 있어, 설치 예정 토지에서 가능한지 상담할 때 함께 확인합니다."
    },
    "relatedCaseSlugs": [],
    "isExample": false,
    "stairs": null
  },
  {
    "slug": "used-container-example",
    "category": "container",
    "name": "중고컨테이너 (예시)",
    "availability": null,
    "summary": "매입·판매 상담",
    "tagline": null,
    "shortDescription": null,
    "layoutSummary": null,
    "images": [
      {
        "src": "images/design-examples/product-container.jpg",
        "alt": "방범창이 달린 창문과 출입문이 있는 회색 컨테이너 디자인 예시 이미지",
        "width": 900,
        "height": 462,
        "space": "외관",
        "caption": null,
        "optionsShown": [],
        "isDesignExample": true
      }
    ],
    "lifestyle": {
      "fitsFor": [],
      "layoutPoints": [],
      "otherPlanHint": null,
      "intro": [
        "중고컨테이너 판매와 매입을 상담합니다.",
        "매입한 컨테이너는 상태에 따라 수리·개선한 뒤 다시 판매하기도 합니다. 크기와 상태, 가격은 보유 현황에 따라 달라지므로 전화로 문의해 주세요."
      ]
    },
    "floorPlan": null,
    "size": {
      "exterior": null,
      "interior": null,
      "loft": null,
      "deck": null
    },
    "rooms": [],
    "keySpecs": [],
    "specGroups": [
      {
        "group": "컨테이너 정보",
        "items": [
          {
            "label": "규격",
            "value": null
          },
          {
            "label": "상태",
            "value": null
          },
          {
            "label": "수리·개선 내용",
            "value": null
          }
        ]
      }
    ],
    "options": [],
    "customization": null,
    "price": {
      "kind": "consult",
      "amount": null,
      "vat": null,
      "appliesTo": null
    },
    "costScope": [
      {
        "item": "운송",
        "status": null
      },
      {
        "item": "장비(크레인 등)",
        "status": null
      }
    ],
    "schedule": {
      "productionNote": null,
      "siteNote": null
    },
    "relatedCaseSlugs": [],
    "isExample": true
  }
];
