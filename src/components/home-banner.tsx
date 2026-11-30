import Link from "next/link";
import { OptimizedImage } from "@/components/optimized-image";
import { homeHero, type HomeHeroFeature } from "@/lib/banners";

const shadeDesktop =
  "linear-gradient(to right, rgba(247,244,239,0.97) 0%, rgba(247,244,239,0.9) 30%, rgba(247,244,239,0.45) 50%, rgba(247,244,239,0) 66%)";
const shadeMobile =
  "linear-gradient(to top, rgba(247,244,239,0.98) 0%, rgba(247,244,239,0.94) 52%, rgba(247,244,239,0.35) 72%, rgba(247,244,239,0) 88%)";

export function HomeBanner() {
  return (
    <section
      aria-label="홈 배너"
      className="relative isolate mt-[4.5rem] flex min-h-[40rem] items-end overflow-hidden bg-[#f7f4ef] sm:mt-20 md:items-center"
    >
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden>
        <OptimizedImage
          src={homeHero.image}
          alt=""
          fill
          priority
          sizes="100vw"
          className="-scale-x-100 object-cover object-[30%_center] md:object-center"
        />
        <div className="absolute inset-0 md:hidden" style={{ background: shadeMobile }} />
        <div className="absolute inset-0 hidden md:block" style={{ background: shadeDesktop }} />
      </div>

      <div className="mx-auto w-full max-w-6xl px-4 pb-20 pt-10 sm:px-8 md:py-16">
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
            className="inline-flex h-12 items-center gap-2.5 rounded-full bg-foreground px-[26px] text-[15px] font-medium text-white transition-opacity duration-300 hover:opacity-85 md:h-[50px]"
          >
            {homeHero.primary.label}
            <span aria-hidden>→</span>
          </Link>
          <Link
            href={homeHero.secondary.href}
            className="border-b border-foreground/35 pb-[3px] text-[15px] text-foreground transition-colors hover:border-foreground"
          >
            {homeHero.secondary.label}
          </Link>
        </div>

        <ul className="mt-9 flex justify-between gap-3.5 md:mt-14 md:justify-start md:gap-8">
          {homeHero.features.map((feature) => (
            <li
              key={feature.lines.join(" ")}
              className="flex flex-col items-center gap-1.5 text-center text-[11px] leading-[1.45] text-[#5f5b55] md:flex-row md:gap-3 md:text-left md:text-[13px] md:leading-[17px]"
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
