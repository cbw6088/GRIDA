import path from "path";
import type { NextConfig } from "next";
import { fileURLToPath } from "url";

const projectRoot = path.dirname(fileURLToPath(import.meta.url));

const nextConfig: NextConfig = {
  turbopack: {
    root: projectRoot,
  },
  experimental: {
    serverActions: {
      // 견적 요청에 현장 사진(압축 후 최대 5장)을 함께 받기 위해 기본 1MB에서 올림
      bodySizeLimit: "10mb",
    },
  },
  async redirects() {
    return [
      {
        source: "/wallpaper/preview",
        destination: "/wallpaper",
        permanent: true,
      },
      {
        source: "/portfolio/yeoksam-commercial",
        destination: "/portfolio/1",
        permanent: true,
      },
      {
        source: "/portfolio/songpa-residential",
        destination: "/portfolio/2",
        permanent: true,
      },
      {
        source: "/portfolio/seocho-residential",
        destination: "/portfolio/3",
        permanent: true,
      },
      {
        source: "/portfolio/itaewon-residential",
        destination: "/portfolio/4",
        permanent: true,
      },
      {
        source: "/portfolio/pungnap-residential",
        destination: "/portfolio/5",
        permanent: true,
      },
      {
        source: "/portfolio/yeoksam-goshitel",
        destination: "/portfolio/6",
        permanent: true,
      },
    ];
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [640, 750, 828, 1080, 1200, 1920],
    imageSizes: [32, 48, 64, 96, 128, 256],
    // 90은 홈 배너 배경용 (확대해서 쓰므로 압축 깨짐을 줄임)
    qualities: [75, 90],
    minimumCacheTTL: 60 * 60 * 24 * 30,
  },
};

export default nextConfig;
