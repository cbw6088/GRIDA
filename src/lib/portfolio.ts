export type PortfolioCategoryId = "residential" | "commercial";

export type PortfolioCategory = {
  id: PortfolioCategoryId;
  label: string;
};

export type PortfolioImage = {
  src?: string;
  alt: string;
  caption?: string;
  /** 이미지가 없을 때 쓰는 배경 톤 */
  tone?: string;
};

export type PortfolioPhase = {
  label: "시공 전" | "초기 작업" | "시공 후";
  images: PortfolioImage[];
};

export type PortfolioGallerySection = {
  title: string;
  description?: string;
  phases: PortfolioPhase[];
  /** @deprecated phases 사용 */
  images?: PortfolioImage[];
};

export type PortfolioProject = {
  id: number;
  title: string;
  category: PortfolioCategoryId;
  location?: string;
  /** 시공에 사용한 도배지 종류 */
  wallpaper?: string;
  /** 제품명·품번 등 상세 표기 */
  wallpaperProduct?: string;
  /** 장판 시공을 함께 진행한 현장 */
  flooring?: boolean;
  summary?: string;
  scope?: string[];
  preview: PortfolioImage;
  gallery?: PortfolioImage[];
  sections?: PortfolioGallerySection[];
  details?: {
    area?: string;
    duration?: string;
    materials?: string[];
    note?: string;
  };
  featured?: boolean;
};

export const portfolioCategories: PortfolioCategory[] = [
  { id: "residential", label: "주거 공간" },
  { id: "commercial", label: "상업 공간" },
];

export type PortfolioFilterId =
  | PortfolioCategoryId
  | "silk"
  | "hapji"
  | "flooring";

export const portfolioFilters: { id: PortfolioFilterId; label: string }[] = [
  { id: "residential", label: "주거" },
  { id: "commercial", label: "상업" },
  { id: "silk", label: "실크" },
  { id: "hapji", label: "합지" },
  { id: "flooring", label: "장판" },
];

const portfolioProjectEntries: Omit<PortfolioProject, "id">[] = [
  {
    title: "신림동 주거공간",
    category: "residential",
    location: "관악구 신림동",
    wallpaper: "광폭합지",
    wallpaperProduct: "제일벽지 6983-1",
    preview: {
      src: "/portfolio/관악구 26-12-30/거실/시공후_거실.JPG",
      alt: "신림동 주거공간 거실 시공 후 내부",
    },
    details: {
      area: "13평",
    },
    sections: [
      {
        title: "거실",
        phases: [],
        images: [
          {
            src: "/portfolio/관악구 26-12-30/거실/시공전후_거실_SNS.jpg",
            alt: "거실 시공 전후",
          },
        ],
      },
      {
        title: "안방",
        phases: [],
        images: [
          {
            src: "/portfolio/관악구 26-12-30/안방/시공전후_안방_SNS.jpg",
            alt: "안방 시공 전후",
          },
        ],
      },
      {
        title: "작은방 1",
        phases: [],
        images: [
          {
            src: "/portfolio/관악구 26-12-30/작은방1/시공전후_작은방1_SNS.jpg",
            alt: "작은방 1 시공 전후",
          },
        ],
      },
      {
        title: "작은방 2",
        phases: [],
        images: [
          {
            src: "/portfolio/관악구 26-12-30/작은방2/시공전후_작은방2_SNS.jpg",
            alt: "작은방 2 시공 전후",
          },
        ],
      },
    ],
    featured: true,
  },
  {
    title: "보문동 주거공간",
    category: "residential",
    location: "성북구 보문동",
    wallpaper: "광폭합지",
    wallpaperProduct: "제일벽지 6985-1",
    preview: {
      src: "/portfolio/보문동 26-12-24/거실/시공후_거실1.JPG",
      alt: "보문동 주거공간 거실 시공 후 내부",
    },
    details: {
      area: "15평",
    },
    sections: [
      {
        title: "거실 1",
        phases: [],
        images: [
          {
            src: "/portfolio/보문동 26-12-24/거실/시공전후_거실1_SNS.jpg",
            alt: "거실 1 시공 전후",
          },
        ],
      },
      {
        title: "거실 2",
        phases: [],
        images: [
          {
            src: "/portfolio/보문동 26-12-24/거실/시공전후_거실2_SNS.jpg",
            alt: "거실 2 시공 전후",
          },
        ],
      },
      {
        title: "안방",
        phases: [],
        images: [
          {
            src: "/portfolio/보문동 26-12-24/안방/시공전후_안방_SNS.jpg",
            alt: "안방 시공 전후",
          },
        ],
      },
      {
        title: "작은방 1",
        phases: [],
        images: [
          {
            src: "/portfolio/보문동 26-12-24/작은방1/시공전후_작은방1_SNS.jpg",
            alt: "작은방 1 시공 전후",
          },
        ],
      },
      {
        title: "작은방 2",
        phases: [],
        images: [
          {
            src: "/portfolio/보문동 26-12-24/작은방2/시공전후_작은방2_SNS.jpg",
            alt: "작은방 2 시공 전후",
          },
        ],
      },
    ],
    featured: true,
  },
  {
    title: "대치동 주거공간",
    category: "residential",
    location: "강남구 대치동",
    wallpaper: "광폭합지",
    wallpaperProduct: "제일벽지 6983-1",
    preview: {
      src: "/portfolio/대치동 26-12-23/거실/시공후_거실.JPG",
      alt: "대치동 주거공간 거실 시공 후 내부",
    },
    details: {
      area: "18평",
    },
    sections: [
      {
        title: "거실",
        phases: [],
        images: [
          {
            src: "/portfolio/대치동 26-12-23/거실/시공전후_거실_SNS.jpg",
            alt: "거실 시공 전후",
          },
        ],
      },
      {
        title: "안방",
        phases: [],
        images: [
          {
            src: "/portfolio/대치동 26-12-23/안방/시공전후_안방_SNS.jpg",
            alt: "안방 시공 전후",
          },
        ],
      },
      {
        title: "방 1",
        phases: [],
        images: [
          {
            src: "/portfolio/대치동 26-12-23/방1/시공전후_방1_SNS.jpg",
            alt: "방 1 시공 전후",
          },
        ],
      },
      {
        title: "방 2",
        phases: [],
        images: [
          {
            src: "/portfolio/대치동 26-12-23/방2/시공전후_방2_SNS.jpg",
            alt: "방 2 시공 전후",
          },
        ],
      },
      {
        title: "복도",
        phases: [],
        images: [
          {
            src: "/portfolio/대치동 26-12-23/복도/시공전후_복도_SNS.jpg",
            alt: "복도 시공 전후",
          },
        ],
      },
    ],
    featured: true,
  },
  {
    title: "다산동 상업공간",
    category: "commercial",
    location: "남양주시 다산동",
    wallpaper: "광폭합지",
    wallpaperProduct: "제일벽지 6985-2",
    preview: {
      src: "/portfolio/다산동 26-12-22/홀1/시공후_홀1.JPG",
      alt: "다산동 상업공간 홀 시공 후 내부",
    },
    details: {
      area: "23평",
    },
    sections: [
      {
        title: "홀 1",
        phases: [],
        images: [
          {
            src: "/portfolio/다산동 26-12-22/홀1/시공전후_홀1_SNS.jpg",
            alt: "홀 1 시공 전후",
          },
        ],
      },
      {
        title: "홀 2",
        phases: [],
        images: [
          {
            src: "/portfolio/다산동 26-12-22/홀2/시공전후_홀2_SNS.jpg",
            alt: "홀 2 시공 전후",
          },
        ],
      },
      {
        title: "복도",
        phases: [],
        images: [
          {
            src: "/portfolio/다산동 26-12-22/복도/시공전후_복도_SNS.jpg",
            alt: "복도 시공 전후",
          },
        ],
      },
      {
        title: "방",
        phases: [],
        images: [
          {
            src: "/portfolio/다산동 26-12-22/방/시공전후_방_SNS.jpg",
            alt: "방 시공 전후",
          },
        ],
      },
    ],
    featured: true,
  },
  {
    title: "이태원 상업공간",
    category: "commercial",
    location: "서울 이태원",
    wallpaper: "광폭합지",
    wallpaperProduct: "제일벽지 6961-3",
    preview: {
      src: "/portfolio/이태원 26-12-19/시공후.JPG",
      alt: "이태원 상업공간 시공 후 내부",
    },
    details: {
      area: "10평",
    },
    sections: [
      {
        title: "내부",
        phases: [],
        images: [
          {
            src: "/portfolio/이태원 26-12-19/시공전후_SNS.jpg",
            alt: "내부 시공 전후",
          },
        ],
      },
    ],
    featured: true,
  },
  {
    title: "다산동 상업공간",
    category: "commercial",
    location: "다산동",
    wallpaper: "광폭합지",
    wallpaperProduct: "제일벽지 6961-1",
    preview: {
      src: "/portfolio/다산동 26-12-17,18/홀/시공후_홀.JPG",
      alt: "다산동 상업공간 홀 시공 후 내부",
    },
    details: {
      area: "27평",
    },
    sections: [
      {
        title: "홀",
        phases: [],
        images: [
          {
            src: "/portfolio/다산동 26-12-17,18/홀/시공전후_홀_SNS.jpg",
            alt: "홀 시공 전후",
          },
        ],
      },
      {
        title: "방",
        phases: [],
        images: [
          {
            src: "/portfolio/다산동 26-12-17,18/방/시공전후_방_SNS.jpg",
            alt: "방 시공 전후",
          },
        ],
      },
    ],
    featured: true,
  },
  {
    title: "휘경동 상업공간",
    category: "commercial",
    location: "동대문구 휘경동",
    wallpaper: "광폭합지",
    wallpaperProduct: "제일벽지 6961-2",
    preview: {
      src: "/portfolio/휘경동 26-12-14,15/홀/시공후_홀1.JPG",
      alt: "휘경동 상업공간 홀 시공 후 내부",
    },
    details: {
      area: "25평",
    },
    sections: [
      {
        title: "홀 1",
        phases: [],
        images: [
          {
            src: "/portfolio/휘경동 26-12-14,15/홀/시공전후_홀1_SNS.jpg",
            alt: "홀 1 시공 전후",
          },
        ],
      },
      {
        title: "홀 2",
        phases: [],
        images: [
          {
            src: "/portfolio/휘경동 26-12-14,15/홀/시공전후_홀2_SNS.jpg",
            alt: "홀 2 시공 전후",
          },
        ],
      },
      {
        title: "입구",
        phases: [],
        images: [
          {
            src: "/portfolio/휘경동 26-12-14,15/입구/시공전후_입구_SNS.jpg",
            alt: "입구 시공 전후",
          },
        ],
      },
    ],
    featured: true,
  },
  {
    title: "관악구 주거공간",
    category: "residential",
    location: "관악구",
    wallpaper: "광폭합지",
    wallpaperProduct: "제일벽지 6955-1",
    preview: {
      src: "/portfolio/관악구 26-11-27/안방/시공후_안방.JPG",
      alt: "관악구 주거공간 안방 시공 후 내부",
    },
    details: {
      area: "17평",
    },
    sections: [
      {
        title: "안방",
        phases: [],
        images: [
          {
            src: "/portfolio/관악구 26-11-27/안방/시공전후_안방_SNS.jpg",
            alt: "안방 시공 전후",
          },
        ],
      },
      {
        title: "작은방",
        phases: [],
        images: [
          {
            src: "/portfolio/관악구 26-11-27/작은방/시공전후_작은방_SNS.jpg",
            alt: "작은방 시공 전후",
          },
        ],
      },
      {
        title: "주방",
        phases: [],
        images: [
          {
            src: "/portfolio/관악구 26-11-27/주방/시공전후_주방_SNS.jpg",
            alt: "주방 시공 전후",
          },
        ],
      },
      {
        title: "복도",
        phases: [],
        images: [
          {
            src: "/portfolio/관악구 26-11-27/복도/시공전후_복도_SNS.jpg",
            alt: "복도 시공 전후",
          },
        ],
      },
    ],
    featured: true,
  },
  {
    title: "청담동 주거공간",
    category: "residential",
    location: "강남구 청담동",
    wallpaper: "실크",
    wallpaperProduct: "제일벽지 552-2, 552-4",
    preview: {
      src: "/portfolio/청담동 26-11-26/거실/시공후_거실.JPG",
      alt: "청담동 주거공간 거실 시공 후 내부",
    },
    details: {
      area: "12평",
    },
    sections: [
      {
        title: "거실",
        phases: [],
        images: [
          {
            src: "/portfolio/청담동 26-11-26/거실/시공전후_거실_SNS.jpg",
            alt: "거실 시공 전후",
          },
        ],
      },
      {
        title: "거실 2",
        phases: [],
        images: [
          {
            src: "/portfolio/청담동 26-11-26/거실2/시공전후_거실2_SNS.jpg",
            alt: "거실 2 시공 전후",
          },
        ],
      },
      {
        title: "방",
        phases: [],
        images: [
          {
            src: "/portfolio/청담동 26-11-26/방/시공전후_방_SNS.jpg",
            alt: "방 시공 전후",
          },
        ],
      },
    ],
    featured: true,
  },
  {
    title: "강동구 주거공간",
    category: "residential",
    location: "강동구",
    wallpaper: "소폭합지",
    preview: {
      src: "/portfolio/강동구 26-11-21/안방/시공후_안방.JPG",
      alt: "강동구 주거공간 안방 시공 후 내부",
    },
    flooring: true,
    details: {
      area: "9평",
      note: "장판 시공 포함",
    },
    sections: [
      {
        title: "안방",
        phases: [],
        images: [
          {
            src: "/portfolio/강동구 26-11-21/안방/시공전후_안방_SNS.jpg",
            alt: "안방 시공 전후",
          },
        ],
      },
      {
        title: "작은방",
        phases: [],
        images: [
          {
            src: "/portfolio/강동구 26-11-21/작은방/시공전후_작은방_SNS.jpg",
            alt: "작은방 시공 전후",
          },
        ],
      },
      {
        title: "주방",
        phases: [],
        images: [
          {
            src: "/portfolio/강동구 26-11-21/주방/시공전후_주방_SNS.jpg",
            alt: "주방 시공 전후",
          },
        ],
      },
    ],
    featured: true,
  },
  {
    title: "강남구 주거공간",
    category: "residential",
    location: "강남구",
    wallpaper: "광폭합지",
    wallpaperProduct: "제일벽지 6961-3",
    preview: {
      src: "/portfolio/강남구 26-11-20/안방/시공후_안방1.JPG",
      alt: "강남구 주거공간 안방 시공 후 내부",
    },
    details: {
      area: "12평",
    },
    sections: [
      {
        title: "안방",
        phases: [],
        images: [
          {
            src: "/portfolio/강남구 26-11-20/시공전후_안방_SNS.jpg",
            alt: "안방 시공 전후",
          },
        ],
      },
      {
        title: "작은방",
        phases: [],
        images: [
          {
            src: "/portfolio/강남구 26-11-20/시공전후_작은방_SNS.jpg",
            alt: "작은방 시공 전후",
          },
        ],
      },
      {
        title: "주방",
        phases: [],
        images: [
          {
            src: "/portfolio/강남구 26-11-20/시공전후_주방_SNS.jpg",
            alt: "주방 시공 전후",
          },
        ],
      },
    ],
    featured: true,
  },
  {
    title: "서초구 주거공간",
    category: "residential",
    location: "서초구",
    wallpaper: "광폭합지",
    wallpaperProduct: "제일벽지 6984-1",
    preview: {
      src: "/portfolio/서초구 26-11-18/거실/시공후_거실1.JPG",
      alt: "서초구 주거공간 거실 시공 후 내부",
    },
    details: {
      area: "23평",
    },
    sections: [
      {
        title: "거실",
        phases: [],
        images: [
          {
            src: "/portfolio/서초구 26-11-18/시공전후_거실_SNS.jpg",
            alt: "거실 시공 전후",
          },
        ],
      },
      {
        title: "안방",
        phases: [],
        images: [
          {
            src: "/portfolio/서초구 26-11-18/시공전후_안방_SNS.jpg",
            alt: "안방 시공 전후",
          },
        ],
      },
      {
        title: "작은방 1",
        phases: [],
        images: [
          {
            src: "/portfolio/서초구 26-11-18/시공전후_작은방1_SNS.jpg",
            alt: "작은방 1 시공 전후",
          },
        ],
      },
      {
        title: "작은방 2",
        phases: [],
        images: [
          {
            src: "/portfolio/서초구 26-11-18/시공전후_작은방2_SNS.jpg",
            alt: "작은방 2 시공 전후",
          },
        ],
      },
      {
        title: "주방",
        phases: [],
        images: [
          {
            src: "/portfolio/서초구 26-11-18/시공전후_주방_SNS.jpg",
            alt: "주방 시공 전후",
          },
        ],
      },
    ],
    featured: true,
  },
  {
    title: "도봉구 주거공간",
    category: "residential",
    location: "도봉구",
    wallpaper: "광폭합지",
    wallpaperProduct: "제일벽지 6965-2",
    preview: {
      src: "/portfolio/도봉구 26-10-26/안방/시공후_안방1.JPG",
      alt: "도봉구 주거공간 안방 시공 후 내부",
    },
    details: {
      area: "12평",
    },
    sections: [
      {
        title: "안방",
        phases: [],
        images: [
          {
            src: "/portfolio/도봉구 26-10-26/시공전후_안방_SNS.jpg",
            alt: "안방 시공 전후",
          },
        ],
      },
      {
        title: "작은방 1",
        phases: [],
        images: [
          {
            src: "/portfolio/도봉구 26-10-26/시공전후_작은방1_SNS.jpg",
            alt: "작은방 1 시공 전후",
          },
        ],
      },
      {
        title: "작은방 2",
        phases: [],
        images: [
          {
            src: "/portfolio/도봉구 26-10-26/시공전후_작은방2_SNS.jpg",
            alt: "작은방 2 시공 전후",
          },
        ],
      },
      {
        title: "주방",
        phases: [],
        images: [
          {
            src: "/portfolio/도봉구 26-10-26/시공전후_주방_SNS.jpg",
            alt: "주방 시공 전후",
          },
        ],
      },
    ],
    featured: true,
  },
  {
    title: "노원구 주거공간",
    category: "residential",
    location: "노원구",
    wallpaper: "광폭합지",
    wallpaperProduct: "제일벽지 6984-4",
    preview: {
      src: "/portfolio/노원구 26-10-22/거실/시공후_거실.JPG",
      alt: "노원구 주거공간 거실 시공 후 내부",
    },
    details: {
      area: "13평",
    },
    sections: [
      {
        title: "거실",
        phases: [],
        images: [
          {
            src: "/portfolio/노원구 26-10-22/시공전후_거실_SNS.jpg",
            alt: "거실 시공 전후",
          },
        ],
      },
      {
        title: "안방",
        phases: [],
        images: [
          {
            src: "/portfolio/노원구 26-10-22/시공전후_안방_SNS.jpg",
            alt: "안방 시공 전후",
          },
        ],
      },
    ],
    featured: true,
  },
  {
    title: "구의동 주거공간",
    category: "residential",
    location: "광진구 구의동",
    wallpaper: "광폭합지",
    preview: {
      src: "/portfolio/구의동 26-10-21/안방/시공후_안방1.JPG",
      alt: "구의동 주거공간 안방 시공 후 내부",
    },
    details: {
      area: "15평",
    },
    sections: [
      {
        title: "거실",
        phases: [],
        images: [
          {
            src: "/portfolio/구의동 26-10-21/시공전후_거실_SNS.jpg",
            alt: "거실 시공 전후",
          },
        ],
      },
      {
        title: "안방",
        phases: [],
        images: [
          {
            src: "/portfolio/구의동 26-10-21/시공전후_안방_SNS.jpg",
            alt: "안방 시공 전후",
          },
        ],
      },
      {
        title: "작은방 1",
        phases: [],
        images: [
          {
            src: "/portfolio/구의동 26-10-21/시공전후_작은방1_SNS.jpg",
            alt: "작은방 1 시공 전후",
          },
        ],
      },
      {
        title: "작은방 2",
        phases: [],
        images: [
          {
            src: "/portfolio/구의동 26-10-21/시공전후_작은방2_SNS.jpg",
            alt: "작은방 2 시공 전후",
          },
        ],
      },
    ],
    featured: true,
  },
  {
    title: "은평구 주거공간",
    category: "residential",
    location: "은평구",
    wallpaper: "소폭합지",
    wallpaperProduct: "660-2",
    preview: {
      src: "/portfolio/은평구 26-10-17/안방/시공후_안방1.JPG",
      alt: "은평구 주거공간 안방 시공 후 내부",
    },
    flooring: true,
    details: {
      area: "13평",
      note: "장판 시공 포함",
    },
    sections: [
      {
        title: "안방",
        phases: [],
        images: [
          {
            src: "/portfolio/은평구 26-10-17/시공전후_안방_SNS.jpg",
            alt: "안방 시공 전후",
          },
        ],
      },
      {
        title: "작은방",
        phases: [],
        images: [
          {
            src: "/portfolio/은평구 26-10-17/시공전후_작은방_SNS.jpg",
            alt: "작은방 시공 전후",
          },
        ],
      },
      {
        title: "주방",
        phases: [],
        images: [
          {
            src: "/portfolio/은평구 26-10-17/시공전후_주방_SNS.jpg",
            alt: "주방 시공 전후",
          },
        ],
      },
    ],
    featured: true,
  },
  {
    title: "중곡동 상업공간",
    category: "commercial",
    location: "광진구 중곡동",
    wallpaper: "광폭합지",
    wallpaperProduct: "제일벽지 1986-2",
    preview: {
      src: "/portfolio/중곡동 26-10-14,15/사무실/시공후_사무실1.JPG",
      alt: "중곡동 상업공간 사무실 시공 후 내부",
    },
    flooring: true,
    details: {
      area: "34평",
      note: "장판 시공 포함",
    },
    sections: [
      {
        title: "사무실",
        phases: [],
        images: [
          {
            src: "/portfolio/중곡동 26-10-14,15/시공전후_사무실_SNS.jpg",
            alt: "사무실 시공 전후",
          },
        ],
      },
      {
        title: "대표실",
        phases: [],
        images: [
          {
            src: "/portfolio/중곡동 26-10-14,15/시공전후_대표실_SNS.jpg",
            alt: "대표실 시공 전후",
          },
        ],
      },
    ],
    featured: true,
  },
  {
    title: "오금동 주거공간",
    category: "residential",
    location: "송파구 오금동",
    wallpaper: "실크",
    wallpaperProduct: "제일벽지 K114-1",
    preview: {
      src: "/portfolio/오금동 26-10-9,10/거실/시공후_거실1.JPG",
      alt: "오금동 주거공간 거실 시공 후 내부",
    },
    details: {
      area: "18평",
    },
    sections: [
      {
        title: "거실",
        phases: [],
        images: [
          {
            src: "/portfolio/오금동 26-10-9,10/시공전후_거실_SNS.jpg",
            alt: "거실 시공 전후",
          },
        ],
      },
      {
        title: "안방",
        phases: [],
        images: [
          {
            src: "/portfolio/오금동 26-10-9,10/시공전후_안방_SNS.jpg",
            alt: "안방 시공 전후",
          },
        ],
      },
      {
        title: "옷방",
        phases: [],
        images: [
          {
            src: "/portfolio/오금동 26-10-9,10/시공전후_옷방_SNS.jpg",
            alt: "옷방 시공 전후",
          },
        ],
      },
      {
        title: "작은방",
        phases: [],
        images: [
          {
            src: "/portfolio/오금동 26-10-9,10/시공전후_작은방_SNS.jpg",
            alt: "작은방 시공 전후",
          },
        ],
      },
    ],
    featured: true,
  },
  {
    title: "하남 주거공간",
    category: "residential",
    location: "하남",
    wallpaper: "실크",
    wallpaperProduct: "제일벽지 K114-1",
    preview: {
      src: "/portfolio/하남 26-10-8/시공후1.JPG",
      alt: "하남 주거공간 시공 후 창가 쪽 내부",
    },
    sections: [
      {
        title: "원룸",
        phases: [],
        images: [
          {
            src: "/portfolio/하남 26-10-8/시공전후_SNS.jpg",
            alt: "원룸 시공 전후",
          },
        ],
      },
    ],
    details: {
      area: "10평",
    },
    featured: true,
  },
  {
    title: "역삼동 고시텔",
    category: "commercial",
    location: "서울 강남구 역삼동",
    wallpaper: "소폭합지",
    preview: {
      src: "/portfolio/역삼동 26-09-23,29/101호/거실/시공후_거실1.JPG",
      alt: "역삼동 고시텔 101호 거실 시공 후 내부",
    },
    sections: [
      {
        title: "101호 거실",
        phases: [],
        images: [
          {
            src: "/portfolio/역삼동 26-09-23,29/시공전후_거실_SNS.jpg",
            alt: "101호 거실 시공 전후",
          },
        ],
      },
      {
        title: "101호 방",
        phases: [],
        images: [
          {
            src: "/portfolio/역삼동 26-09-23,29/시공전후_방_SNS.jpg",
            alt: "101호 방 시공 전후",
          },
        ],
      },
      {
        title: "102호 거실",
        phases: [
          {
            label: "시공 후",
            images: [
              {
                src: "/portfolio/역삼동 26-09-23,29/102호/거실/시공후_거실1.JPG",
                alt: "102호 거실 시공 후 내부",
              },
              {
                src: "/portfolio/역삼동 26-09-23,29/102호/거실/시공후_거실2.JPG",
                alt: "102호 거실 시공 후 다른 각도",
              },
            ],
          },
        ],
      },
      {
        title: "102호 안방",
        phases: [
          {
            label: "시공 후",
            images: [
              {
                src: "/portfolio/역삼동 26-09-23,29/102호/안방/시공후_안방1.JPG",
                alt: "102호 안방 시공 후 내부",
              },
              {
                src: "/portfolio/역삼동 26-09-23,29/102호/안방/시공후_안방2.JPG",
                alt: "102호 안방 시공 후 다른 각도",
              },
            ],
          },
        ],
      },
      {
        title: "102호 작은방",
        phases: [
          {
            label: "시공 후",
            images: [
              {
                src: "/portfolio/역삼동 26-09-23,29/102호/작은방/시공후_작은방1.JPG",
                alt: "102호 작은방 시공 후 내부",
              },
              {
                src: "/portfolio/역삼동 26-09-23,29/102호/작은방/시공후_작은방2.JPG",
                alt: "102호 작은방 시공 후 다른 각도",
              },
            ],
          },
        ],
      },
      {
        title: "210호",
        phases: [],
        images: [
          {
            src: "/portfolio/역삼동 26-09-23,29/시공전후_210호_SNS.jpg",
            alt: "210호 시공 전후",
          },
        ],
      },
      {
        title: "310호",
        phases: [],
        images: [
          {
            src: "/portfolio/역삼동 26-09-23,29/시공전후_310호_SNS.jpg",
            alt: "310호 시공 전후",
          },
        ],
      },
    ],
    featured: true,
  },
  {
    title: "풍납동 주거공간",
    category: "residential",
    location: "서울 송파구 풍납동",
    wallpaper: "실크",
    preview: {
      src: "/portfolio/풍납동26-09-18/작은방/작은방_시공후2.JPG",
      alt: "풍납동 주거공간 작은방 시공 후 내부",
    },
    sections: [
      {
        title: "안방",
        phases: [],
        images: [
          {
            src: "/portfolio/풍납동26-09-18/시공전후_안방_SNS.jpg",
            alt: "안방 시공 전후",
          },
        ],
      },
      {
        title: "작은방",
        phases: [
          {
            label: "시공 후",
            images: [
              {
                src: "/portfolio/풍납동26-09-18/작은방/작은방_시공후1.JPG",
                alt: "작은방 시공 후 내부",
              },
              {
                src: "/portfolio/풍납동26-09-18/작은방/작은방_시공후2.JPG",
                alt: "작은방 시공 후 창가 쪽",
              },
            ],
          },
        ],
      },
      {
        title: "주방",
        phases: [],
        images: [
          {
            src: "/portfolio/풍납동26-09-18/시공전후_주방_SNS.jpg",
            alt: "주방 시공 전후",
          },
        ],
      },
    ],
    featured: true,
  },
  {
    title: "이태원 주거공간",
    category: "residential",
    location: "서울 이태원",
    wallpaper: "광폭합지",
    preview: {
      src: "/portfolio/이태원26-09-19/안방/안방_작업후1.JPG",
      alt: "이태원 주거공간 안방 시공 후 내부",
    },
    sections: [
      {
        title: "거실",
        phases: [],
        images: [
          {
            src: "/portfolio/이태원26-09-19/시공전후_거실_SNS.jpg",
            alt: "거실 시공 전후",
          },
        ],
      },
      {
        title: "안방",
        phases: [],
        images: [
          {
            src: "/portfolio/이태원26-09-19/시공전후_안방_SNS.jpg",
            alt: "안방 시공 전후",
          },
        ],
      },
      {
        title: "작은방",
        phases: [],
        images: [
          {
            src: "/portfolio/이태원26-09-19/시공전후_작은방_SNS.jpg",
            alt: "작은방 시공 전후",
          },
        ],
      },
    ],
    featured: true,
  },
  {
    title: "서초구 주거공간",
    category: "residential",
    location: "서울 서초구",
    wallpaper: "소폭합지",
    preview: {
      src: "/portfolio/서초구26-09-06/거실/시공후_거실1.JPG",
      alt: "서초구 주거공간 거실 시공 후 내부",
    },
    sections: [
      {
        title: "거실",
        phases: [],
        images: [
          {
            src: "/portfolio/서초구26-09-06/거실/시공전후_거실_SNS.jpg",
            alt: "거실 시공 전후",
          },
          {
            src: "/portfolio/서초구26-09-06/거실/시공전후_거실2_SNS.jpg",
            alt: "거실 시공 전후 2",
          },
        ],
      },
      {
        title: "안방",
        phases: [],
        images: [
          {
            src: "/portfolio/서초구26-09-06/안방/시공전후_안방_SNS.jpg",
            alt: "안방 시공 전후",
          },
        ],
      },
      {
        title: "작은방",
        phases: [],
        images: [
          {
            src: "/portfolio/서초구26-09-06/작은방/시공전후_작은방_SNS.jpg",
            alt: "작은방 시공 전후",
          },
        ],
      },
      {
        title: "몰딩",
        phases: [],
        images: [
          {
            src: "/portfolio/서초구26-09-06/몰딩/시공전후_몰딩_SNS.jpg",
            alt: "몰딩 시공 전후",
          },
        ],
      },
    ],
    featured: true,
  },
  {
    title: "송파구 주거공간",
    category: "residential",
    location: "서울 송파구",
    wallpaper: "광폭합지",
    preview: {
      src: "/portfolio/송파구26-09-05,07/거실/시공후_거실1.JPG",
      alt: "송파구 주거공간 거실 시공 후 내부",
    },
    sections: [
      {
        title: "거실",
        phases: [],
        images: [
          {
            src: "/portfolio/송파구26-09-05,07/시공전후_거실_SNS.jpg",
            alt: "거실 시공 전후",
          },
        ],
      },
      {
        title: "안방",
        phases: [],
        images: [
          {
            src: "/portfolio/송파구26-09-05,07/시공전후_안방_SNS.jpg",
            alt: "안방 시공 전후",
          },
        ],
      },
      {
        title: "중간방",
        phases: [],
        images: [
          {
            src: "/portfolio/송파구26-09-05,07/시공전후_중간방_SNS.jpg",
            alt: "중간방 시공 전후",
          },
        ],
      },
      {
        title: "작은방",
        phases: [],
        images: [
          {
            src: "/portfolio/송파구26-09-05,07/시공전후_작은방_SNS.jpg",
            alt: "작은방 시공 전후",
          },
        ],
      },
    ],
    featured: true,
  },
  {
    title: "역삼동 상업공간",
    category: "commercial",
    location: "서울 강남구 역삼동",
    wallpaper: "광폭합지",
    preview: {
      src: "/portfolio/역삼동/3층/시공후3.JPG",
      alt: "역삼동 상업공간 3층 아치형 창호가 있는 시공 후 내부",
    },
    sections: [
      {
        title: "지하 1층",
        phases: [],
        images: [
          {
            src: "/portfolio/역삼동/시공전후_지하1층_SNS.jpg",
            alt: "지하 1층 시공 전후",
          },
        ],
      },
      {
        title: "3층",
        phases: [],
        images: [
          {
            src: "/portfolio/역삼동/시공전후_3층_SNS.jpg",
            alt: "3층 시공 전후",
          },
        ],
      },
      {
        title: "4층",
        phases: [],
        images: [
          {
            src: "/portfolio/역삼동/시공전후_4층_SNS.jpg",
            alt: "4층 시공 전후",
          },
        ],
      },
      {
        title: "5층",
        phases: [],
        images: [
          {
            src: "/portfolio/역삼동/시공전후_5층_SNS.jpg",
            alt: "5층 시공 전후",
          },
        ],
      },
      {
        title: "다락",
        phases: [],
        images: [
          {
            src: "/portfolio/역삼동/시공전후_다락_SNS.jpg",
            alt: "다락 시공 전후",
          },
        ],
      },
    ],
    featured: true,
  },
];

export const portfolioProjects: PortfolioProject[] =
  portfolioProjectEntries.map((project, index) => ({
    id: portfolioProjectEntries.length - index,
    ...project,
  }));

export function getCategoryLabel(id: PortfolioCategoryId) {
  return portfolioCategories.find((category) => category.id === id)?.label ?? id;
}

export function getProjectById(id: number) {
  return portfolioProjects.find((project) => project.id === id);
}

export function getProjectHref(project: Pick<PortfolioProject, "id">) {
  return `/portfolio/${project.id}`;
}

export function parseProjectId(value: string) {
  if (!/^\d+$/.test(value)) return null;
  const id = Number(value);
  return id > 0 ? id : null;
}

export function getFeaturedProjects(limit = 3) {
  return portfolioProjects.filter((project) => project.featured).slice(0, limit);
}

export function getWallpaperKind(wallpaper?: string) {
  if (!wallpaper) return undefined;
  if (
    wallpaper.includes("광폭합지") ||
    wallpaper.includes("장폭합지") ||
    wallpaper.includes("장폭") ||
    wallpaper.includes("광폭")
  ) {
    return "광폭합지";
  }
  if (wallpaper.includes("소폭합지")) return "소폭합지";
  if (wallpaper.includes("합지")) return "합지";
  if (wallpaper.includes("실크")) return "실크";
  if (wallpaper.includes("한지")) return "한지";
  if (wallpaper.includes("뮤럴")) return "뮤럴";
  return wallpaper;
}

export function formatProjectFacts(
  project: Pick<PortfolioProject, "location" | "wallpaper">,
) {
  return [project.location, getWallpaperKind(project.wallpaper)]
    .filter(Boolean)
    .join(" · ");
}

export function isPortfolioFilterId(value: unknown): value is PortfolioFilterId {
  return portfolioFilters.some((filter) => filter.id === value);
}

/** 사례가 속한 필터(공간·벽지·장판) 목록 */
export function getProjectFilterIds(
  project: Pick<PortfolioProject, "category" | "wallpaper" | "flooring">,
): PortfolioFilterId[] {
  const ids: PortfolioFilterId[] = [project.category];
  if (project.wallpaper?.includes("실크")) ids.push("silk");
  if (project.wallpaper?.includes("합지")) ids.push("hapji");
  if (project.flooring) ids.push("flooring");
  return ids;
}

export function getPortfolioFilterHref(id: PortfolioFilterId) {
  return `/portfolio?filter=${id}`;
}

export function getPortfolioFilterLabel(id: PortfolioFilterId) {
  return portfolioFilters.find((filter) => filter.id === id)?.label ?? id;
}

export function getWallpaperGuideHref(wallpaper?: string) {
  if (
    wallpaper?.includes("합지") ||
    wallpaper?.includes("장폭")
  ) {
    return "/wallpaper#hapji";
  }
  if (wallpaper?.includes("실크")) return "/wallpaper#silk";
  return "/wallpaper";
}

const spaceLabels: Record<PortfolioCategoryId, string> = {
  residential: "주거",
  commercial: "상업",
};

export function getSpaceLabel(id: PortfolioCategoryId) {
  return spaceLabels[id];
}

export function formatWallpaperDetail(
  project: Pick<PortfolioProject, "wallpaper" | "wallpaperProduct">,
) {
  const kind = getWallpaperKind(project.wallpaper);
  if (!kind) return undefined;
  return project.wallpaperProduct ? `${kind} (${project.wallpaperProduct})` : kind;
}

export type PortfolioDetailFact = {
  label: string;
  value: string;
  href?: string;
};

export function getProjectDetailFacts(
  project: Pick<
    PortfolioProject,
    "category" | "location" | "wallpaper" | "wallpaperProduct" | "details"
  >,
): PortfolioDetailFact[] {
  const wallpaper = formatWallpaperDetail(project);

  return [
    project.location
      ? { label: "위치", value: project.location }
      : undefined,
    { label: "공간", value: getSpaceLabel(project.category) },
    wallpaper
      ? {
          label: "벽지",
          value: wallpaper,
          href: getWallpaperGuideHref(project.wallpaper),
        }
      : undefined,
    project.details?.area
      ? { label: "평수", value: project.details.area }
      : undefined,
  ].filter((fact): fact is PortfolioDetailFact => Boolean(fact));
}

export type PortfolioLightboxItem = {
  src: string;
  alt: string;
  caption?: string;
  context: string;
};

export function getProjectLightboxItems(
  project: Pick<PortfolioProject, "sections" | "gallery">,
) {
  const items: PortfolioLightboxItem[] = [];

  if (project.sections?.length) {
    for (const section of project.sections) {
      if (section.phases?.length) {
        for (const phase of section.phases) {
          for (const image of phase.images) {
            if (!image.src) continue;
            items.push({
              src: image.src,
              alt: image.alt,
              caption: image.caption,
              context: `${section.title} · ${phase.label}`,
            });
          }
        }
        continue;
      }

      for (const image of section.images ?? []) {
        if (!image.src) continue;
        items.push({
          src: image.src,
          alt: image.alt,
          caption: image.caption,
          context: section.title,
        });
      }
    }

    return items;
  }

  for (const image of project.gallery ?? []) {
    if (!image.src) continue;
    items.push({
      src: image.src,
      alt: image.alt,
      caption: image.caption,
      context: image.caption ?? image.alt,
    });
  }

  return items;
}
