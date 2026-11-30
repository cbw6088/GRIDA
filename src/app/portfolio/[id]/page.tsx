import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PortfolioProjectGallery } from "@/components/portfolio-project-gallery";
import {
  formatWallpaperDetail,
  getCategoryLabel,
  getPortfolioFilterHref,
  getPortfolioFilterLabel,
  getProjectById,
  getProjectDetailFacts,
  getProjectFilterIds,
  getProjectHref,
  parseProjectId,
  portfolioProjects,
} from "@/lib/portfolio";
import { pageMetadata } from "@/lib/seo";

type PortfolioDetailPageProps = {
  params: Promise<{ id: string }>;
};

export function generateStaticParams() {
  return portfolioProjects.map((project) => ({ id: String(project.id) }));
}

export async function generateMetadata({
  params,
}: PortfolioDetailPageProps): Promise<Metadata> {
  const { id } = await params;
  const projectId = parseProjectId(id);
  const project = projectId ? getProjectById(projectId) : undefined;

  if (!project) {
    return pageMetadata({
      title: "도배 시공 포트폴리오",
      description:
        "서울·경기 주거·상업 공간 도배 시공 사례를 확인하세요.",
      keywords: ["도배 포트폴리오", "도배 시공 사례"],
      path: "/portfolio",
    });
  }

  const categoryLabel = getCategoryLabel(project.category);
  const spaceKeyword =
    project.category === "commercial" ? "상업 도배" : "주거 도배";

  return pageMetadata({
    title: `${project.title} 도배 시공`,
    description: [
      project.location,
      categoryLabel,
      formatWallpaperDetail(project),
      project.details?.area,
      project.details?.note,
      "도배 시공 사례입니다.",
      "시공 전후 사진으로 인테리어 마감을 확인하세요.",
    ]
      .filter(Boolean)
      .join(" "),
    keywords: [
      spaceKeyword,
      "도배 시공 사례",
      "인테리어 시공",
      formatWallpaperDetail(project),
      project.location ? `${project.location} 도배` : undefined,
    ].filter((keyword): keyword is string => Boolean(keyword)),
    path: getProjectHref(project),
  });
}

export default async function PortfolioDetailPage({
  params,
}: PortfolioDetailPageProps) {
  const { id } = await params;
  const projectId = parseProjectId(id);
  const project = projectId ? getProjectById(projectId) : undefined;

  if (!project) {
    notFound();
  }

  const categoryLabel = getCategoryLabel(project.category);

  return (
    <main className="px-5 pb-24 pt-44 sm:px-8 md:pb-32 md:pt-48">
      <div className="mx-auto w-full max-w-6xl">
        <Link
          href="/portfolio"
          className="inline-flex items-center text-sm text-muted transition-colors hover:text-foreground"
        >
          ← 포트폴리오로 돌아가기
        </Link>

        <p className="mt-8 text-sm tracking-[0.22em] text-muted">{categoryLabel}</p>
        <h1 className="mt-4 text-4xl font-medium tracking-tight text-foreground sm:text-5xl">
          {project.title}
        </h1>
        <dl className="mt-6 flex flex-col gap-2 text-base">
          {getProjectDetailFacts(project).map((fact) => (
            <div key={fact.label} className="flex gap-3">
              <dt className="shrink-0 text-muted">{fact.label}:</dt>
              <dd>
                {fact.href ? (
                  <Link
                    href={fact.href}
                    className="text-foreground transition-opacity hover:opacity-60"
                  >
                    {fact.value}
                  </Link>
                ) : (
                  fact.value
                )}
              </dd>
            </div>
          ))}
        </dl>
        {project.details?.note ? (
          <p className="mt-3 text-sm text-muted">*{project.details.note}</p>
        ) : null}
        <ul className="mt-5 flex flex-wrap gap-2" aria-label="이 사례의 분류">
          {getProjectFilterIds(project).map((filterId) => (
            <li key={filterId}>
              <Link
                href={getPortfolioFilterHref(filterId)}
                className="inline-flex h-8 items-center border border-line px-3 text-sm text-muted transition-colors hover:border-foreground/30 hover:text-foreground"
              >
                #{getPortfolioFilterLabel(filterId)}
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-6 h-px w-12 bg-foreground" />

        <PortfolioProjectGallery project={project} />

        <div className="mt-14 border-t border-line pt-10">
          <p className="text-sm text-muted">비슷한 공간 시공이 필요하신가요?</p>
          <Link
            href="/contact"
            className="mt-4 inline-flex text-sm text-foreground transition-opacity hover:opacity-60"
          >
            상담 문의하기 →
          </Link>
        </div>
      </div>
    </main>
  );
}
