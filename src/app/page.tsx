import { OptimizedImage } from "@/components/optimized-image";
import Link from "next/link";
import { BlogCard } from "@/components/blog-card";
import { HomeBanner } from "@/components/home-banner";
import { HomeSectionNav } from "@/components/home-section-nav";
import { blogPosts } from "@/lib/posts";
import {
  formatProjectFacts,
  getCategoryLabel,
  getFeaturedProjects,
  getProjectHref,
} from "@/lib/portfolio";
import { siteConfig } from "@/lib/site";

const previewWorks = getFeaturedProjects(3);
const previewPosts = blogPosts.slice(0, 3);

export default function HomePage() {
  return (
    <main>
      <h1 className="sr-only">{siteConfig.titleDefault}</h1>
      <HomeBanner />
      <HomeSectionNav />

      <section id="intro" className="scroll-mt-[7.5rem] sm:scroll-mt-32 relative overflow-hidden px-5 py-24 sm:px-8 md:py-28">
        <div
          // top을 충분히 내려서 흐림 효과가 섹션 윗선에서 잘려 가로줄처럼 보이지 않게
          className="animate-soft-pulse pointer-events-none absolute -left-20 top-36 h-56 w-56 rounded-full blur-3xl"
          style={{ background: "rgba(var(--shape-sage), 0.18)" }}
          aria-hidden
        />
        <div
          className="animate-drift-spin pointer-events-none absolute bottom-10 right-[12%] h-24 w-24"
          style={{ background: "rgba(var(--shape-clay), 0.22)" }}
          aria-hidden
        />

        <div className="relative mx-auto grid w-full max-w-6xl gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
          <div className="relative">
            <p className="text-sm tracking-[0.22em] text-muted">소개</p>
            <h2 className="mt-4 text-3xl font-medium leading-snug tracking-tight text-foreground sm:text-4xl">
              벽에서 시작하는
              <br />
              공간의 분위기
            </h2>
          </div>
          <div className="flex flex-col justify-end">
            <p className="max-w-xl text-pretty break-keep text-base leading-8 text-muted sm:text-[1.05rem]">
              {siteConfig.name}은 도배 시공으로 집과 공간의 결을 다시 만듭니다.
              꼼꼼한 바탕 작업과 깔끔한 마감으로, 벽이 곧 공간의 표정이 되게
              합니다.
            </p>
            <Link
              href="/introduction"
              className="mt-8 inline-flex w-fit items-center gap-2 text-sm text-foreground transition-all duration-300 hover:gap-3 hover:opacity-60"
            >
              소개
              <span aria-hidden>→</span>
            </Link>
          </div>
        </div>
      </section>

      <section id="wallpaper" className="scroll-mt-[7.5rem] sm:scroll-mt-32 relative border-t border-line px-5 py-24 sm:px-8 md:py-28">
        <div className="relative mx-auto grid w-full max-w-6xl gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-20">
          <div className="relative">
            <p className="text-sm tracking-[0.22em] text-muted">도배지</p>
            <h2 className="mt-4 text-3xl font-medium leading-snug tracking-tight text-foreground sm:text-4xl">
              공간에 맞는
              <br />
              벽지 고르기
            </h2>
          </div>
          <div className="flex flex-col justify-end">
            <p className="max-w-xl text-pretty break-keep text-base leading-8 text-muted sm:text-[1.05rem]">
              합지, 실크, 한지, 뮤럴처럼 벽지마다 어울리는 공간과 마감이
              다릅니다. 종류를 비교한 뒤 공간에 맞게 골라 보시면 됩니다.
            </p>
            <div className="mt-8 flex flex-wrap gap-x-8 gap-y-3">
              <Link
                href="/wallpaper"
                className="inline-flex w-fit items-center gap-2 text-sm text-foreground transition-all duration-300 hover:gap-3 hover:opacity-60"
              >
                도배지 안내
                <span aria-hidden>→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section id="works" className="scroll-mt-[7.5rem] sm:scroll-mt-32 relative border-t border-line px-5 py-24 sm:px-8 md:py-28">
        <div className="mx-auto w-full max-w-6xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm tracking-[0.22em] text-muted">시공 사례</p>
              <h2 className="mt-4 text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
                최근 시공
              </h2>
            </div>
            <Link
              href="/portfolio"
              className="text-sm text-foreground transition-all duration-300 hover:opacity-60"
            >
              시공 사례 →
            </Link>
          </div>

          <ul className="mt-12 grid gap-4 md:grid-cols-3">
            {previewWorks.map((work) => {
              const facts = formatProjectFacts(work);

              return (
                <li key={work.id} className="group">
                  <Link
                    href={getProjectHref(work)}
                    className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
                  >
                    <div className="relative aspect-[4/5] overflow-hidden bg-soft transition-transform duration-700 ease-out group-hover:-translate-y-0.5">
                      {work.preview.src ? (
                        <OptimizedImage
                          src={work.preview.src}
                          alt={work.preview.alt}
                          fill
                          className="object-cover"
                          sizes="(max-width: 768px) 100vw, 33vw"
                        />
                      ) : (
                        <div
                          className="absolute inset-0"
                          style={{
                            background:
                              work.preview.tone ?? "rgba(142, 158, 148, 0.28)",
                          }}
                          aria-hidden
                        />
                      )}
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white via-white/90 to-transparent p-5 pt-16">
                        <p className="text-xs tracking-[0.18em] text-muted">
                          {getCategoryLabel(work.category)}
                        </p>
                        <p className="mt-2 text-xl font-medium tracking-tight text-foreground">
                          {work.title}
                        </p>
                        {facts ? (
                          <p className="mt-2 text-sm text-muted">{facts}</p>
                        ) : null}
                      </div>
                    </div>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      <section id="blog" className="scroll-mt-[7.5rem] sm:scroll-mt-32 relative border-t border-line px-5 py-24 sm:px-8 md:py-28">
        <div className="mx-auto w-full max-w-6xl">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm tracking-[0.22em] text-muted">블로그</p>
              <h2 className="mt-4 text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
                도배 전에 읽어 보기
              </h2>
            </div>
            <Link
              href="/blog"
              className="text-sm text-foreground transition-all duration-300 hover:opacity-60"
            >
              블로그 →
            </Link>
          </div>

          <ul className="mt-12 grid gap-x-8 gap-y-14 md:grid-cols-3">
            {previewPosts.map((post) => (
              <BlogCard
                key={post.slug}
                post={post}
                heading="h3"
                sizes="(max-width: 768px) 100vw, 33vw"
              />
            ))}
          </ul>
        </div>
      </section>

      <section id="contact" className="scroll-mt-[7.5rem] sm:scroll-mt-32 relative overflow-hidden border-t border-line px-5 py-24 sm:px-8 md:py-28">
        <div
          className="animate-orb-breathe pointer-events-none absolute -right-16 top-0 h-64 w-64 rounded-full blur-3xl"
          style={{ background: "rgba(var(--shape-slate), 0.2)" }}
          aria-hidden
        />
        <div
          className="animate-drift-y pointer-events-none absolute bottom-8 right-[22%] h-20 w-20 rounded-full border"
          style={{
            borderColor: "rgba(var(--shape-sage), 0.4)",
            background: "rgba(var(--shape-sage), 0.1)",
          }}
          aria-hidden
        />
        <div
          className="animate-drift-xy pointer-events-none absolute bottom-10 right-28 hidden h-14 w-14 md:block"
          style={{ background: "rgba(var(--shape-clay), 0.28)" }}
          aria-hidden
        />

        <div className="relative mx-auto flex w-full max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-end">
          <div>
            <p className="text-sm tracking-[0.22em] text-muted">문의하기</p>
            <h2 className="mt-4 text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              무료 견적 문의
            </h2>
            <p className="mt-4 max-w-md text-pretty break-keep text-muted">
              평수와 방 개수, 현장 사진 몇 장만 남겨 주시면 확인 후 견적을
              안내해 드립니다.
            </p>
          </div>
          <div className="relative flex flex-wrap items-center gap-6 md:gap-9">
            <Link
              href="/contact#quote"
              className="group inline-flex h-12 items-center gap-2.5 rounded-full bg-foreground px-[26px] text-[15px] font-medium text-white transition-opacity duration-300 hover:opacity-90"
            >
              견적 요청하기
              <span
                aria-hidden
                className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1.5 group-focus-visible:translate-x-1.5 motion-reduce:transition-none"
              >
                →
              </span>
            </Link>
            <a
              href={`tel:${siteConfig.contact.phoneTel}`}
              className="group relative pb-[3px] text-[15px] text-foreground"
            >
              전화 상담 {siteConfig.contact.phoneDisplay}
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-px bg-foreground/30"
              />
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-0 h-px origin-left scale-x-0 bg-foreground transition-transform duration-500 ease-out group-hover:scale-x-100 group-focus-visible:scale-x-100 motion-reduce:transition-none"
              />
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
