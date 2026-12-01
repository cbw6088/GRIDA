"use client";

import { useEffect, useRef, useState } from "react";

/** 헤더의 페이지 메뉴와 겹치지 않도록 홈 섹션 제목에 맞춘 목차 이름 */
export const homeSections = [
  { id: "intro", label: "우리 이야기" },
  { id: "wallpaper", label: "벽지 고르기" },
  { id: "works", label: "최근 시공" },
  { id: "blog", label: "도배 전에 읽기" },
  { id: "contact", label: "견적 문의" },
] as const;

type SectionId = (typeof homeSections)[number]["id"];

/**
 * 섹션 이동 띠.
 * 처음(배너가 보일 때)에는 숨어 있다가, 배너를 지나 스크롤하면
 * 고정 헤더 아래로 내려오며 나타납니다.
 */
export function HomeSectionNav() {
  const [active, setActive] = useState<SectionId | null>(null);
  const [shown, setShown] = useState(false);
  const listRef = useRef<HTMLUListElement>(null);
  // 띠 버튼을 눌러 이동하는 동안에는 지나가는 섹션에 따라 표시가 바뀌지 않도록 고정
  const lockRef = useRef(false);

  function jumpTo(id: SectionId) {
    setActive(id);
    lockRef.current = true;
    let timer = window.setTimeout(unlock, 200);
    function onScroll() {
      window.clearTimeout(timer);
      timer = window.setTimeout(unlock, 150);
    }
    function unlock() {
      lockRef.current = false;
      window.removeEventListener("scroll", onScroll);
    }
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  // 모바일: 현재 섹션 항목이 목차 가운데 보이도록 옆으로 자동 스크롤
  useEffect(() => {
    const list = listRef.current;
    const current = list?.querySelector<HTMLElement>("[aria-current]");
    if (!list || !current || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({
      left: current.offsetLeft - (list.clientWidth - current.offsetWidth) / 2,
      behavior: "smooth",
    });
  }, [active]);

  useEffect(() => {
    const banner = document.querySelector('section[aria-label="홈 배너"]');
    if (!banner) return;
    // 배너 아래끝이 "헤더(최대 80px) + 띠(45px) + 여유" 위로 올라가면 띠를 보여줌.
    // 띠의 01번을 눌러 첫 섹션으로 이동해도(섹션 윗선이 띠 바로 아래) 띠가 사라지지 않게.
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShown(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { rootMargin: "-140px 0px 0px 0px" },
    );
    observer.observe(banner);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const targets = homeSections
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => Boolean(element));

    // 화면 위쪽 1/3 지점을 지나는 섹션을 현재 섹션으로 표시
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (lockRef.current) return;
          if (entry.isIntersecting) setActive(entry.target.id as SectionId);
        }
      },
      { rootMargin: "-30% 0px -65% 0px" },
    );
    for (const target of targets) observer.observe(target);

    // 배너까지 다시 올라가면 선택 해제
    const first = targets[0];
    function onScroll() {
      if (lockRef.current) return;
      if (first && first.getBoundingClientRect().top > window.innerHeight * 0.3) {
        setActive(null);
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <nav
      aria-label="홈 섹션 바로가기"
      inert={!shown}
      aria-hidden={!shown}
      // 유리처럼 비치는 반투명 배경 + 강한 블러 (뒤 콘텐츠가 흐릿하게 비침)
      className={`fixed inset-x-0 top-[4.5rem] z-30 border-b border-white/50 bg-white/45 shadow-[0_8px_24px_-16px_rgba(0,0,0,0.25)] backdrop-blur-xl backdrop-saturate-150 transition-[translate,opacity] duration-300 ease-out motion-reduce:transition-none sm:top-20 ${
        shown ? "translate-y-0 opacity-100" : "pointer-events-none -translate-y-full opacity-0"
      }`}
    >
      {/* 모바일은 폭이 좁아 옆으로 밀어서 보는 목차 */}
      <ul
        ref={listRef}
        className="mx-auto flex h-11 w-full max-w-6xl items-center gap-7 overflow-x-auto px-4 [scrollbar-width:none] sm:justify-center sm:gap-10 sm:px-8 [&::-webkit-scrollbar]:hidden">
        {homeSections.map((section, index) => {
          const selected = active === section.id;
          return (
            <li key={section.id} className="h-full shrink-0">
              <a
                href={`#${section.id}`}
                onClick={() => jumpTo(section.id)}
                aria-current={selected ? "location" : undefined}
                className={`group relative flex h-full items-center gap-1.5 whitespace-nowrap text-[13px] transition-colors duration-300 motion-reduce:transition-none sm:text-sm ${
                  selected
                    ? "font-medium text-foreground"
                    : "text-[#4a4a4a] hover:text-foreground"
                }`}
              >
                <span
                  aria-hidden
                  className={`text-[11px] tabular-nums tracking-wide ${
                    selected ? "text-[#a87b55]" : "text-[#9a948c]"
                  }`}
                >
                  {String(index + 1).padStart(2, "0")}
                </span>
                {section.label}
                <span
                  aria-hidden
                  className={`absolute inset-x-0 bottom-0 h-[2px] bg-foreground transition-transform duration-300 ease-out motion-reduce:transition-none ${
                    selected ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                  }`}
                />
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
