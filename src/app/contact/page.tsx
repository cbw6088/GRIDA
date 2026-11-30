import type { Metadata } from "next";
import Link from "next/link";
import { ContactFaqList } from "@/components/contact-faq-list";
import { CornerMark } from "@/components/corner-mark";
import { QuoteRequestForm } from "@/components/quote-request-form";
import { RevealOnScroll } from "@/components/reveal-on-scroll";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "도배 시공 상담",
  description:
    "서울·경기 도배 시공 상담 및 견적 문의. 자주 묻는 질문과 함께 주거·상업 공간 도배, 합지·실크 선택까지 편하게 남겨 주세요.",
  keywords: [
    "도배 견적",
    "도배 상담",
    "도배 문의",
    "인테리어 상담",
    "서울 도배 견적",
    "경기 도배 견적",
    "도배 FAQ",
  ],
  path: "/contact",
});

const prepareItems = [
  "시공하려는 공간 (아파트, 오피스텔, 상가 등)",
  "대략적인 평수",
  "방 개수 (주방 및 거실 제외)",
  "기존 벽지 (실크, 합지, 기타, 모름)",
  "원하시는 일정 (급하신 정도)",
  "시공 위치 (시, 구)",
  "관심 있는 벽지 (소폭합지, 광폭합지, 실크, 합지+실크)",
];

const faqs = [
  {
    question: "견적은 어떻게 나오나요?",
    answer:
      "벽 면적, 바탕 상태, 선택하신 벽지에 따라 달라집니다. 공간과 대략적인 범위를 말씀해 주시면 그 자리에서 견적을 드릴 수 있습니다. 벽 보수가 많거나 범위가 애매할 때만 현장을 보고 조율하기도 합니다.",
  },
  {
    question: "하루 만에 끝나나요?",
    answer:
      "방 하나나 부분 도배는 당일에 끝나는 경우가 많습니다. 집 전체나 바탕 보수가 많으면 하루이틀 더 걸릴 수 있습니다.",
  },
  {
    question: "가구는 누가 옮기나요?",
    answer:
      "벽을 비워 주시면 시공이 수월합니다. 옮기기 어려운 큰 가구가 있으면 미리 말씀해 주세요. 가능한 범위에서 함께 맞춥니다.",
  },
  {
    question: "방 하나, 한쪽 벽만 해도 되나요?",
    answer:
      "부분 도배도 진행합니다. 방 하나, 거실 한쪽 벽처럼 범위가 작아도 편하게 문의해 주세요.",
  },
  {
    question: "주말에도 가능한가요?",
    answer:
      "일정에 따라 주말 시공도 상담합니다. 원하시는 날짜를 먼저 알려 주시면 맞춰 보겠습니다.",
  },
  {
    question: "시공 후 문제가 생기면 A/S가 되나요?",
    answer: `시공일로부터 ${siteConfig.warranty} 동안, 도배 시공 하자에 한해 무상 A/S를 해 드립니다. 벽지 들뜸, 이음새 벌어짐처럼 시공으로 생긴 문제가 보이면 사진과 함께 연락해 주세요. 확인 후 방문해 보수해 드립니다. 다만 다른 공사로 인한 손상, 사용 중 생긴 파손·오염·긁힘 등 고객 과실, 누수·결로처럼 건물 자체의 문제로 생긴 경우는 무상 A/S 대상이 아닙니다.`,
  },
];

export default function ContactPage() {
  const { phoneDisplay, phoneTel, email, area } = siteConfig.contact;

  return (
    <main>
      <section className="relative overflow-hidden border-b border-line px-5 pb-20 pt-44 sm:px-8 md:pb-28 md:pt-48">
        <div
          className="animate-orb-breathe pointer-events-none absolute -right-[6%] top-[12%] h-[20rem] w-[20rem] rounded-full blur-3xl"
          style={{ background: "rgba(var(--shape-slate), 0.2)" }}
          aria-hidden
        />
        <div
          className="animate-drift-xy pointer-events-none absolute bottom-20 right-[20%] hidden h-24 w-24 md:block"
          style={{ background: "rgba(var(--shape-clay), 0.24)" }}
          aria-hidden
        />
        <div
          className="animate-drift-y pointer-events-none absolute left-[10%] top-40 h-14 w-14 rotate-12"
          style={{ background: "rgba(var(--shape-sage), 0.28)" }}
          aria-hidden
        />

        <div className="relative mx-auto w-full max-w-6xl">
          <p className="animate-fade-up text-sm tracking-[0.22em] text-muted">
            연락하기
          </p>
          <h1 className="animate-fade-up-1 mt-5 max-w-2xl text-[clamp(2.4rem,6vw,4.25rem)] font-medium leading-[1.12] tracking-tight text-foreground">
            상담 및 문의
          </h1>
          <div className="animate-draw-line mt-6 h-px w-16 bg-foreground/80" />
          <p className="animate-fade-up-2 mt-6 max-w-xl text-pretty break-keep text-base leading-8 text-muted sm:text-lg">
            견적과 일정 상담이 필요하시면 편하게 연락해 주세요. 견적 요청을
            남겨 주시거나, 전화·문자·메일로 연락해 주셔도 됩니다.
          </p>
          <div className="animate-fade-up-3 mt-10 flex flex-wrap gap-3">
            <a
              href="#quote"
              className="inline-flex h-11 items-center bg-foreground px-5 text-sm text-white transition-all duration-300 hover:-translate-y-0.5 hover:opacity-85"
            >
              견적 요청
            </a>
            <a
              href={`tel:${phoneTel}`}
              className="inline-flex h-11 items-center border border-line bg-white/60 px-5 text-sm text-foreground backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/40"
            >
              전화하기
            </a>
            <a
              href={`mailto:${email}`}
              className="inline-flex h-11 items-center border border-line bg-white/60 px-5 text-sm text-foreground backdrop-blur-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/40"
            >
              메일 보내기
            </a>
          </div>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-line px-5 py-24 sm:px-8 md:py-28">
        <div
          className="animate-soft-pulse pointer-events-none absolute -left-16 top-16 h-48 w-48 rounded-full blur-3xl"
          style={{ background: "rgba(var(--shape-sage), 0.16)" }}
          aria-hidden
        />

        <div className="relative mx-auto grid w-full max-w-6xl gap-14 md:grid-cols-2 md:gap-20">
          <RevealOnScroll>
            <p className="text-sm tracking-[0.22em] text-muted">연락처</p>
            <h2 className="mt-4 text-3xl font-medium tracking-tight text-foreground">
              직접 연락
            </h2>

            <dl className="mt-10 space-y-8">
              <div className="relative border-t border-line pt-6 pl-4 pr-12">
                <span
                  className="absolute left-0 top-6 h-3 w-px"
                  style={{ background: "rgba(var(--shape-sage), 0.9)" }}
                  aria-hidden
                />
                <CornerMark className="right-0 top-6 h-6 w-6" />
                <dt className="text-sm tracking-[0.18em] text-muted">전화</dt>
                <dd className="mt-2">
                  <a
                    href={`tel:${phoneTel}`}
                    className="text-xl text-foreground transition-opacity hover:opacity-60"
                  >
                    {phoneDisplay}
                  </a>
                </dd>
              </div>
              <div className="relative border-t border-line pt-6 pl-4 pr-12">
                <span
                  className="absolute left-0 top-6 h-3 w-px"
                  style={{ background: "rgba(var(--shape-clay), 0.9)" }}
                  aria-hidden
                />
                <CornerMark className="right-0 top-6 h-6 w-6" />
                <dt className="text-sm tracking-[0.18em] text-muted">이메일</dt>
                <dd className="mt-2">
                  <a
                    href={`mailto:${email}`}
                    className="break-all text-xl text-foreground transition-opacity hover:opacity-60"
                  >
                    {email}
                  </a>
                </dd>
              </div>
              <div className="relative border-t border-line pt-6 pl-4 pr-12">
                <span
                  className="absolute left-0 top-6 h-3 w-px"
                  style={{ background: "rgba(var(--shape-slate), 0.9)" }}
                  aria-hidden
                />
                <CornerMark className="right-0 top-6 h-6 w-6" />
                <dt className="text-sm tracking-[0.18em] text-muted">시공 지역</dt>
                <dd className="mt-2 text-xl text-foreground">{area}</dd>
                <p className="mt-2 text-sm text-muted">
                  그 외 인근 지역은 일정에 따라 상담 가능합니다.
                </p>
              </div>
            </dl>
          </RevealOnScroll>

          <RevealOnScroll delay={0.08}>
            <p className="text-sm tracking-[0.22em] text-muted">안내</p>
            <h2 className="mt-4 text-3xl font-medium tracking-tight text-foreground">
              문의 전에 알려주시면
              <br className="md:hidden" /> 좋아요
            </h2>
            <p className="mt-4 text-pretty break-keep leading-7 text-muted">
              아래 내용이 있으면 상담이 더 빨라집니다. 다 모르셔도 괜찮으니,
              알고 계신 부분만 말씀해 주세요.
            </p>

            <ul className="mt-8 space-y-3">
              {prepareItems.map((item, index) => (
                <li
                  key={item}
                  className="relative flex gap-3 border border-line px-4 py-3 pr-12 text-sm text-foreground"
                >
                  <CornerMark className="right-3 top-1/2 h-5 w-5 -translate-y-1/2" />
                  <span className="text-muted">0{index + 1}</span>
                  <span className="text-pretty break-keep">{item}</span>
                </li>
              ))}
            </ul>

            <p className="mt-6 text-sm leading-7 text-muted">
              벽지 종류가 궁금하시면{" "}
              <Link
                href="/wallpaper"
                className="text-foreground underline decoration-line underline-offset-4 transition-colors hover:decoration-foreground"
              >
                도배지 안내
              </Link>
              를, 시공 후 관리는{" "}
              <Link
                href="/introduction#aftercare"
                className="text-foreground underline decoration-line underline-offset-4 transition-colors hover:decoration-foreground"
              >
                소개 페이지
              </Link>
              를 참고해 주세요.
            </p>
          </RevealOnScroll>
        </div>
      </section>

      <section
        id="quote"
        className="relative scroll-mt-24 overflow-hidden border-b border-line px-5 py-24 sm:px-8 md:py-28"
      >
        <div
          className="animate-soft-pulse pointer-events-none absolute -right-10 top-16 h-56 w-56 rounded-full blur-3xl"
          style={{ background: "rgba(var(--shape-sand), 0.2)" }}
          aria-hidden
        />

        <div className="relative mx-auto grid w-full max-w-6xl gap-12 md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:items-start md:gap-16">
          <RevealOnScroll>
            <p className="text-sm tracking-[0.22em] text-muted">견적</p>
            <h2 className="mt-4 text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              견적 요청
            </h2>
            <p className="mt-4 max-w-md text-pretty break-keep leading-7 text-muted">
              공간과 연락처를 남겨 주시면 확인 후 연락드립니다. 면적이나 벽지
              종류를 정확히 모르셔도 괜찮습니다.
            </p>
          </RevealOnScroll>
          <RevealOnScroll delay={0.08}>
            <QuoteRequestForm />
          </RevealOnScroll>
        </div>
      </section>

      <section className="relative overflow-hidden border-b border-line px-5 py-24 sm:px-8 md:py-28">
        <div
          className="animate-soft-pulse pointer-events-none absolute right-0 top-10 h-48 w-48 rounded-full blur-3xl"
          style={{ background: "rgba(var(--shape-slate), 0.14)" }}
          aria-hidden
        />

        <div className="relative mx-auto w-full max-w-6xl">
          <RevealOnScroll>
            <p className="text-sm tracking-[0.22em] text-muted">안내</p>
            <h2 className="mt-4 text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              자주 묻는 질문
            </h2>
            <p className="mt-4 max-w-xl text-pretty break-keep text-muted">
              전화 전에 많이 물어보시는 내용입니다. 여기에 없는 부분은 편하게
              연락해 주세요.
            </p>
          </RevealOnScroll>

          <RevealOnScroll delay={0.08}>
            <ContactFaqList faqs={faqs} />
          </RevealOnScroll>
        </div>
      </section>

      <section className="relative overflow-hidden px-5 py-24 sm:px-8 md:py-28">
        <div
          className="animate-orb-breathe pointer-events-none absolute -right-10 bottom-0 h-56 w-56 rounded-full blur-3xl"
          style={{ background: "rgba(var(--shape-clay), 0.18)" }}
          aria-hidden
        />
        <div
          className="animate-drift-spin pointer-events-none absolute bottom-16 right-[26%] hidden h-16 w-16 rounded-full border md:block"
          style={{
            borderColor: "rgba(var(--shape-sage), 0.4)",
            background: "rgba(var(--shape-sage), 0.1)",
          }}
          aria-hidden
        />

        <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-sm tracking-[0.22em] text-muted">응답</p>
            <h2 className="mt-4 text-3xl font-medium tracking-tight text-foreground sm:text-4xl">
              남겨 주시면 확인 후
              <br />
              연락드립니다
            </h2>
            <p className="mt-4 max-w-md text-pretty break-keep text-muted">
              통화가 어려우시면 문자나 메일로 남겨 주셔도 됩니다.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href="#quote"
              className="relative inline-flex h-11 items-center bg-foreground px-5 text-sm text-white transition-all duration-300 hover:-translate-y-0.5 hover:opacity-85"
            >
              견적 요청
            </a>
            <a
              href={`tel:${phoneTel}`}
              className="relative inline-flex h-11 items-center border border-line px-5 text-sm text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/40"
            >
              {phoneDisplay}
            </a>
            <a
              href={`mailto:${email}`}
              className="relative inline-flex h-11 items-center border border-line px-5 text-sm text-foreground transition-all duration-300 hover:-translate-y-0.5 hover:border-foreground/40"
            >
              {email}
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
