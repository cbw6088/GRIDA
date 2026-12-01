import Link from "next/link";
import { OptimizedImage } from "@/components/optimized-image";
import { homeHero, type HomeHeroFeature } from "@/lib/banners";

/** 데스크톱: 사진은 그대로 두고 글자 뒤에만 하얗게 번지는 빛 */
const textGlowDesktop =
  "radial-gradient(ellipse closest-side at 45% 50%, rgba(255,255,255,0.94) 0%, rgba(255,255,255,0.88) 50%, rgba(255,255,255,0.55) 76%, rgba(255,255,255,0) 100%)";
/** 모바일: 글자 영역만 덮고, 맨 아래(아이콘 영역 옆)는 사진이 보이게 */
const shadeMobile =
  "linear-gradient(to top, rgba(247,244,239,0) 0px, rgba(247,244,239,0.7) 90px, rgba(247,244,239,0.96) 150px, rgba(247,244,239,0.94) 58%, rgba(247,244,239,0.35) 76%, rgba(247,244,239,0) 90%)";

export function HomeBanner() {
  return (
    <section
      aria-label="홈 배너"
      className="relative isolate mt-[4.5rem] flex min-h-[34rem] items-end md:min-h-[40rem] overflow-hidden bg-[#f7f4ef] sm:mt-20 md:items-center"
    >
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <OptimizedImage
          src={homeHero.image}
          alt=""
          fill
          priority
          sizes="100vw"
          // 모바일: 좌우 반전. 데스크톱: 반전 없이 왼쪽 기준 1.15배 확대해
          // 사진 오른쪽의 뿌연 부분을 잘라내고 공간이 꽉 차 보이게
          quality={90}
          className="-scale-x-100 object-cover object-[30%_center] md:origin-left md:scale-115 md:object-center"
        />
        <div className="absolute inset-0 md:hidden" style={{ background: shadeMobile }} />
      </div>

      <div className="relative mx-auto w-full max-w-6xl px-4 pb-36 pt-10 sm:px-8 md:pb-36 md:pt-16">
        <div
          aria-hidden
          className="pointer-events-none absolute -bottom-20 -left-48 -top-20 -z-10 hidden w-[58rem] md:block"
          style={{ background: textGlowDesktop }}
        />
        <p className="text-[13px] font-medium tracking-[0.2em] text-[#a87b55]">
          {homeHero.kicker}
        </p>
        <h2 className="mt-5 text-[2.25rem] font-medium leading-[1.18] tracking-[-0.035em] text-foreground md:mt-[22px] md:text-[clamp(2.5rem,4.8vw,4.125rem)]">
          {homeHero.titleLines[0]}
          <br />
          {homeHero.titleLines[1]}
        </h2>
        <p className="mt-6 max-w-[27rem] break-keep text-[15px] leading-[1.8] text-[#5f5b55] md:text-[17px]">
          {homeHero.description}
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-6 md:gap-9">
          <Link
            href={homeHero.primary.href}
            className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-foreground px-[26px] text-[15px] font-medium text-white transition-opacity duration-300 hover:opacity-90 md:h-[50px]"
          >
            {homeHero.primary.label}
            {/* 마우스를 올리면 화살표가 오른쪽으로 살짝 */}
            <span
              aria-hidden
              className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5 motion-reduce:transition-none"
            >
              →
            </span>
          </Link>
          <Link
            href={homeHero.secondary.href}
            className="group relative pb-[3px] text-[15px] text-foreground"
          >
            {homeHero.secondary.label}
            <span
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-px bg-foreground/30"
            />
            {/* 마우스를 올리면 진한 밑줄이 왼쪽에서 오른쪽으로 채워짐 */}
            <span
              aria-hidden
              className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-foreground transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
            />
          </Link>
        </div>

      </div>

      {/* 배너 왼쪽 아래를 잘라낸 듯한 흰 영역에 아이콘 배치 (모바일은 세로형 아이콘) */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0">
        <div className="mx-auto w-full max-w-6xl px-4 sm:px-8">
          <ul className="pointer-events-auto relative inline-flex items-center gap-5 rounded-tr-[28px] bg-white py-4 pr-6 md:gap-10 md:py-6 md:pr-10">
            {/* 화면 왼쪽 끝까지 흰색 연장 */}
            {/* 1px 겹쳐서 두 흰 면 사이에 세로 실선이 생기지 않게 */}
            <li aria-hidden className="absolute inset-y-0 right-[calc(100%-1px)] w-screen bg-white" />
            {/* 오른쪽 아래 안쪽으로 둥글게 파인 모서리 */}
            <li
              aria-hidden
              className="absolute bottom-0 left-[calc(100%-1px)] size-7"
              style={{
                background:
                  "radial-gradient(circle at 100% 0, transparent 27.5px, #ffffff 28px)",
              }}
            />
            {homeHero.features.map((feature) => (
              <li
                key={feature.lines.join(" ")}
                className="flex flex-col items-center gap-1.5 text-center text-[11px] leading-[1.45] text-[#3f3b36] md:flex-row md:gap-3 md:text-left md:text-[13px] md:leading-[17px]"
              >
                <FeatureIcon icon={feature.icon} />
                <span>
                  {feature.lines[0]}
                  <br />
                  {feature.lines[1]}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** 아이콘 높이 = 데스크톱 2줄 텍스트 높이(17px × 2) */
function FeatureIcon({ icon }: { icon: HomeHeroFeature["icon"] }) {
  return (
    <svg
      // 그림 둘레 여백만 잘라낸 영역 (선 두께까지 포함해 잘리지 않게)
      viewBox="1.85 1.75 20.3 20.3"
      fill="none"
      stroke="currentColor"
      strokeWidth={icon === "layers" ? 1.3 : 1.4}
      className="size-[22px] shrink-0 text-foreground md:size-[34px]"
      aria-hidden
    >
      {icon === "layers" ? (
        <>
          <path d="M12 3 3 8l9 5 9-5-9-5z" />
          <path d="m3 12 9 5 9-5" />
          <path d="m3 16 9 5 9-5" />
        </>
      ) : icon === "shield" ? (
        <>
          <path d="M12 3l7 3v6c0 4.5-3 7.5-7 9-4-1.5-7-4.5-7-9V6l7-3z" />
          <path d="M9 12l2 2 4-4" />
        </>
      ) : (
        <>
          <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z" />
          <circle cx="12" cy="9.5" r="2.5" />
        </>
      )}
    </svg>
  );
}
