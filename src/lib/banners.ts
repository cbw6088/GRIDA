export type HomeHeroFeature = {
  icon: "layers" | "shield" | "pin";
  /** 두 줄로 표시 */
  lines: [string, string];
};

export const homeHero = {
  kicker: "서울 · 경기 도배 시공",
  titleLines: ["공간을 그리고,", "벽을 완성합니다"],
  description:
    "바탕 작업부터 이음새 마감까지 꼼꼼하게. 우리 집에 맞는 도배 견적을 부담 없이 받아 보세요.",
  primary: { href: "/contact#quote", label: "무료 견적 문의" },
  secondary: { href: "/portfolio", label: "시공 사례 보기" },
  /** 좌우 반전해서 사용 (글자 쪽이 비도록) */
  image: "/banners/construction.jpg",
  features: [
    { icon: "layers", lines: ["꼼꼼한", "바탕 작업"] },
    { icon: "shield", lines: ["1년", "무상 A/S"] },
    { icon: "pin", lines: ["서울 · 경기", "출장 견적"] },
  ] satisfies HomeHeroFeature[],
};
