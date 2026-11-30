"use client";

import Link from "next/link";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Suspense } from "react";
import { OptimizedImage } from "@/components/optimized-image";
import {
  formatProjectFacts,
  getCategoryLabel,
  getProjectFilterIds,
  getProjectHref,
  isPortfolioFilterId,
  portfolioFilters,
  portfolioProjects,
  type PortfolioFilterId,
  type PortfolioProject,
} from "@/lib/portfolio";

type FilterId = "all" | PortfolioFilterId;

function PortfolioCard({
  project,
  priority = false,
}: {
  project: PortfolioProject;
  priority?: boolean;
}) {
  const categoryLabel = getCategoryLabel(project.category);
  const facts = [formatProjectFacts(project), project.flooring ? "장판" : ""]
    .filter(Boolean)
    .join(" · ");

  return (
    <li className="group">
      <Link
        href={getProjectHref(project)}
        className="block focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground"
      >
        <div className="relative aspect-[4/5] overflow-hidden bg-soft">
          {project.preview.src ? (
            <OptimizedImage
              src={project.preview.src}
              alt={project.preview.alt}
              fill
              priority={priority}
              className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            />
          ) : (
            <div
              className="absolute inset-0 transition-transform duration-700 ease-out group-hover:scale-[1.02]"
              style={{ background: project.preview.tone ?? "var(--soft)" }}
              aria-hidden
            />
          )}
          <div className="absolute right-5 top-5 h-8 w-8 border border-foreground/15 transition-transform duration-500 group-hover:rotate-45" />
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-white via-white/90 to-transparent p-5 pt-16">
            <p className="text-xs tracking-[0.18em] text-muted">{categoryLabel}</p>
            <p className="mt-2 text-xl font-medium tracking-tight text-foreground">
              {project.title}
            </p>
            {facts ? (
              <p className="mt-2 text-sm text-muted">{facts}</p>
            ) : null}
          </div>
        </div>
      </Link>
    </li>
  );
}

function PortfolioGridView({
  activeFilter,
  onSelect,
}: {
  activeFilter: FilterId;
  onSelect?: (filter: FilterId) => void;
}) {
  const filteredProjects =
    activeFilter === "all"
      ? portfolioProjects
      : portfolioProjects.filter((project) =>
          getProjectFilterIds(project).includes(activeFilter),
        );

  const filters: { id: FilterId; label: string }[] = [
    { id: "all", label: "전체" },
    ...portfolioFilters,
  ];

  return (
    <>
      <div className="mt-10 flex flex-wrap gap-2" role="group" aria-label="시공 사례 필터">
        {filters.map((filter) => {
          const selected = activeFilter === filter.id;
          return (
            <button
              key={filter.id}
              type="button"
              aria-pressed={selected}
              onClick={() => onSelect?.(filter.id)}
              className={`inline-flex h-9 items-center border px-3 text-sm transition-colors ${
                selected
                  ? "border-foreground bg-foreground text-white"
                  : "border-line text-muted hover:border-foreground/30 hover:text-foreground"
              }`}
            >
              {filter.label}
            </button>
          );
        })}
      </div>

      {filteredProjects.length > 0 ? (
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProjects.map((project, index) => (
            <PortfolioCard
              key={project.id}
              project={project}
              priority={index === 0}
            />
          ))}
        </ul>
      ) : (
        <div className="mt-10 border border-line bg-soft px-6 py-14 text-center">
          <p className="text-sm tracking-[0.18em] text-muted">준비 중</p>
          <p className="mt-3 text-base text-foreground">
            해당 카테고리의 시공 사례를 준비하고 있습니다.
          </p>
        </div>
      )}
    </>
  );
}

function PortfolioGridWithParams() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const param = searchParams.get("filter");
  const activeFilter: FilterId = isPortfolioFilterId(param) ? param : "all";

  return (
    <PortfolioGridView
      activeFilter={activeFilter}
      onSelect={(filter) => {
        const href =
          filter === "all" ? pathname : `${pathname}?filter=${filter}`;
        router.replace(href, { scroll: false });
      }}
    />
  );
}

/** URL의 ?filter= 값으로 필터를 고릅니다. 정적 HTML에는 전체 목록이 담깁니다. */
export function PortfolioGrid() {
  return (
    <Suspense fallback={<PortfolioGridView activeFilter="all" />}>
      <PortfolioGridWithParams />
    </Suspense>
  );
}
