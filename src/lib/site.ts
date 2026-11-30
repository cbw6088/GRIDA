export const siteConfig = {
  name: "그리다, 공간",
  nameEn: "Grida, Space",
  url: "https://grida-space.com",
  titleDefault: "그리다, 공간 | 서울 경기 도배 시공",
  description:
    "서울·경기 아파트, 주택, 상가 도배 시공. 주거·상업 인테리어에 맞는 합지·실크 상담부터 단정한 마감까지 그리다 공간이 완성합니다.",
  slogan: "공간을 그리고, 벽을 완성하다",
  ogImage: "/brand/og.jpg",
  contact: {
    phoneDisplay: "010 4186 6088",
    phoneTel: "01041866088",
    email: "cbw60881@gmail.com",
    area: "서울 / 경기",
  },
  business: {
    name: "그리다, 공간",
    owner: "최병우",
    registrationNumber: "804-20-02349",
  },
  /** 시공 후 무상 A/S 기간 */
  warranty: "1년",
  nav: [
    { href: "/", label: "홈", labelEn: "Home" },
    { href: "/introduction", label: "소개", labelEn: "Introduction" },
    { href: "/wallpaper", label: "도배지 안내", labelEn: "Wallpaper" },
    { href: "/portfolio", label: "시공 사례", labelEn: "Portfolio" },
    { href: "/blog", label: "블로그", labelEn: "Blog" },
    { href: "/contact", label: "문의하기", labelEn: "Contact us" },
  ],
} as const;
