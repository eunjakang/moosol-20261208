// ─────────────────────────────────────────────────────────────
// 제23회 벤처인대회 수상업체 (2026년) 데이터
//
// ⚠️ 아래 업체 명단은 2025년(제22회) 자료를 임시로 넣어 둔 것입니다.
//    협회에서 2026년 명단을 받으면 companies 부분만 교체하세요.
//
// 홍보물 넣는 법
//   1) 이미지 파일을 public/promo/ 폴더에 넣습니다. (예: dongyang.jpg)
//   2) 해당 업체의 images 배열에 파일명을 적습니다. (예: ['dongyang.jpg'])
//      여러 장이면 ['dongyang-1.jpg', 'dongyang-2.jpg'] 처럼 순서대로 적습니다.
//   3) images가 비어 있으면 업체명은 클릭되지 않고 글자로만 보입니다.
//
// color 값: amber, blue, cyan, lime, teal, purple, rose (award.css에 정의)
// ─────────────────────────────────────────────────────────────
export const CVA_LINK = "https://cva.or.kr/index#home";

export const EVENT_TITLE = "2026년 수상자 및 수상기업";

export const awards = [
  {
    title: "중소벤처기업부장관표창",
    color: "indigo",
    companies: [
      { com: "주안홀세일㈜", name: "이상훈", images: ["주안홀세일.jpg"] },
      {
        com: "주식회사 삼일바이오",
        name: "김동완",
        images: ["삼일바이오.jpg"],
      },
    ],
  },
  {
    title: "충남지방중소벤처기업청장표창",
    color: "rose",
    companies: [
      { com: "주식회사 록희원", name: "조성욱", images: ["록희원.jpg"] },
      { com: "디에이치피", name: "박대환", images: ["디에이치피.jpg"] },
      { com: "다인디자인", name: "강덕성", images: ["다인디자인.jpg"] },
    ],
  },
  {
    title: "충청남도지사표창",
    color: "purple",
    companies: [
      {
        com: "㈜엠에스머트리얼즈",
        name: "전청민",
        images: ["엠에스머트리얼즈.jpg"],
      },
      {
        com: "농업회사법인슬로커 주식회사",
        name: "김정혁",
        images: ["슬로커.jpg"],
      },
    ],
  },
  {
    title: "천안시장표창",
    color: "teal",
    companies: [
      { com: "그을림", name: "최경민", images: ["그을림.jpg"] },
      { com: "스카이컨설팅", name: "현병호", images: ["스카이컨설팅.jpg"] },
    ],
  },
  {
    title: "아산시장표창",
    color: "lime",
    companies: [
      { com: "주식회사 코브", name: "이우제", images: ["코브.jpg"] },
      { com: "주식회사 촌놈", name: "장석인", images: ["촌놈.png"] },
    ],
  },
  {
    title: "충청남도교육감표창",
    color: "cyan",
    companies: [
      { com: "㈜금강웰빙푸드", name: "황철", images: ["금강웰빙푸드.png"] },
    ],
  },
  {
    title: "충남테크노파크원장표창",
    color: "blue",
    companies: [
      { com: "㈜한올푸드", name: "최혜정", images: ["한올푸드.jpg"] },
      { com: "주식회사 백산이엔지", name: "노기호", images: [] },
      { com: "필리아디자인", name: "강명빈", images: ["필리아디자인.jpg"] },
      { com: "㈜리워드", name: "공배준", images: [] },
      { com: "㈜건향촌이야기", name: "박광석", images: ["향촌.jpg"] },
    ],
  },
  {
    title: "충남콘텐츠진흥원장표창",
    color: "amber",
    companies: [
      { com: "메타로지 주식회사", name: "장석봉", images: ["메타로지.jpg"] },
      { com: "㈜그린에이아이", name: "하순태", images: ["그린에이아이.png"] },
      { com: "㈜늘품교육", name: "정혜은", images: ["늘품교육.jpg"] },
      { com: "㈜어반스페이스", name: "위지명", images: ["어반스페이스.jpg"] },
    ],
  },
];

export const SPONSORS = [
  { label: "후원기관", value: "중소벤처기업부", images: ["벤처기업.png"] },
  {
    label: "후원기업",
    value: "(주)에이티이엔지",
    images: ["에이티이엔지.jpg"],
  },
];
