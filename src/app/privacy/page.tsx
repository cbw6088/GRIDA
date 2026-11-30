import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { pageMetadata } from "@/lib/seo";
import { siteConfig } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "개인정보처리방침",
  description: `${siteConfig.name}의 개인정보 수집·이용 및 처리 방침입니다.`,
  path: "/privacy",
});

const effectiveDate = "2026년 11월 30일";

/** 개인정보 처리를 맡기는 업체 (모두 미국 소재) */
const processors = [
  {
    name: "Vercel Inc.",
    task: "웹사이트 호스팅 및 견적 요청 처리 서버 운영",
    site: "vercel.com",
  },
  {
    name: "Resend, Inc.",
    task: "견적 요청 내용을 담당자 메일로 발송",
    site: "resend.com",
  },
  {
    name: "Google LLC",
    task: "견적 요청 메일 수신 및 보관(Gmail)",
    site: "google.com",
  },
];

const remedies = [
  { name: "개인정보침해신고센터", contact: "privacy.kisa.or.kr / 국번 없이 118" },
  { name: "개인정보 분쟁조정위원회", contact: "www.kopico.go.kr / 1833-6972" },
  { name: "대검찰청", contact: "www.spo.go.kr / 국번 없이 1301" },
  { name: "경찰청", contact: "ecrm.police.go.kr / 국번 없이 182" },
];

export default function PrivacyPage() {
  const { business, contact } = siteConfig;

  const sections: { title: string; body: ReactNode }[] = [
    {
      title: "1. 처리하는 개인정보 항목",
      body: (
        <>
          <p>웹사이트 견적 요청 시 아래 정보를 받습니다.</p>
          <ul>
            <li>필수: 이름, 연락처, 시공 공간</li>
            <li>
              선택: 평수, 방 개수, 기존 벽지, 희망 일정, 위치(시·구), 관심 벽지,
              추가로 남긴 내용, 현장 사진
            </li>
          </ul>
          <p>
            현장 사진은 견적을 위해 벽 상태를 확인하는 데만 사용합니다. 사람이나
            개인 물품이 찍히지 않도록 벽 위주로 찍어 주세요. 사진의 위치 정보 등
            촬영 정보는 전송 전에 브라우저에서 지워집니다.
          </p>
        </>
      ),
    },
    {
      title: "2. 처리 목적",
      body: <p>견적 상담, 시공 일정 안내, 시공 후 A/S 연락에만 사용합니다.</p>,
    },
    {
      title: "3. 처리 및 보유 기간",
      body: (
        <p>
          상담이 끝난 뒤 1년 동안 보관하고, 기간이 지나면 지체 없이 파기합니다.
          시공을 진행한 경우 무상 A/S 기간({siteConfig.warranty})이 끝날 때까지
          보관한 뒤 파기합니다. 다른 법령에서 보관을 요구하는 경우에는 그 기간을
          따릅니다.
        </p>
      ),
    },
    {
      title: "4. 동의를 거부할 권리",
      body: (
        <p>
          개인정보 수집·이용에 동의하지 않으실 수 있습니다. 다만 동의하지 않으면
          웹사이트 견적 요청은 보낼 수 없으며, 전화나 문자로 상담하실 수
          있습니다.
        </p>
      ),
    },
    {
      title: "5. 제3자 제공",
      body: <p>받은 개인정보는 다른 사람이나 업체에 제공하지 않습니다.</p>,
    },
    {
      title: "6. 처리 위탁 및 국외 이전",
      body: (
        <>
          <p>
            견적 요청을 받고 보관하기 위해 아래 업체에 처리를 맡깁니다. 이 업체들은
            미국에 있어, 견적 요청을 보내시는 시점에 위 1번 항목이 암호화된
            네트워크로 미국 서버에 전송·보관됩니다. 보유 기간은 위 3번과 같습니다.
          </p>
          <ul>
            {processors.map((item) => (
              <li key={item.name}>
                {item.name} (미국, {item.site}) — {item.task}
              </li>
            ))}
          </ul>
          <p>
            국외 이전을 원하지 않으시면 웹사이트 견적 요청 대신 전화나 문자로
            상담해 주세요.
          </p>
        </>
      ),
    },
    {
      title: "7. 파기 절차 및 방법",
      body: (
        <p>
          보유 기간이 지난 정보는 메일과 기록에서 삭제해 다시 볼 수 없도록
          합니다. 종이로 출력한 자료가 있다면 분쇄하거나 소각합니다.
        </p>
      ),
    },
    {
      title: "8. 안전성 확보 조치",
      body: (
        <ul>
          <li>견적 요청은 암호화된 연결(HTTPS)로만 주고받습니다.</li>
          <li>받은 정보는 대표자만 열람할 수 있도록 관리합니다.</li>
          <li>메일 계정은 비밀번호와 추가 인증으로 보호합니다.</li>
        </ul>
      ),
    },
    {
      title: "9. 자동 수집 장치(쿠키)",
      body: (
        <p>
          이 웹사이트는 쿠키 등 방문자를 식별하는 자동 수집 장치를 사용하지
          않습니다.
        </p>
      ),
    },
    {
      title: "10. 정보주체의 권리와 행사 방법",
      body: (
        <p>
          언제든 본인 정보의 열람, 정정, 삭제, 처리 정지를 요청하실 수 있습니다.
          아래 보호책임자에게 전화나 이메일로 말씀해 주시면 지체 없이
          처리합니다. 대리인을 통해서도 요청하실 수 있습니다.
        </p>
      ),
    },
    {
      title: "11. 개인정보 보호책임자",
      body: (
        <ul>
          <li>
            {business.name} 대표 {business.owner}
          </li>
          <li>
            전화{" "}
            <a href={`tel:${contact.phoneTel}`} className="underline underline-offset-2">
              {contact.phoneDisplay}
            </a>
          </li>
          <li>
            이메일{" "}
            <a href={`mailto:${contact.email}`} className="underline underline-offset-2">
              {contact.email}
            </a>
          </li>
        </ul>
      ),
    },
    {
      title: "12. 권익 침해 구제 방법",
      body: (
        <>
          <p>
            개인정보 침해에 대한 상담이나 신고가 필요하시면 아래 기관에 문의하실
            수 있습니다.
          </p>
          <ul>
            {remedies.map((item) => (
              <li key={item.name}>
                {item.name}: {item.contact}
              </li>
            ))}
          </ul>
        </>
      ),
    },
    {
      title: "13. 처리방침의 변경",
      body: (
        <p>
          이 방침이 바뀌면 시행일과 함께 이 페이지에 알립니다.
        </p>
      ),
    },
  ];

  return (
    <main className="px-5 pb-24 pt-44 sm:px-8 md:pt-48">
      <div className="mx-auto w-full max-w-3xl">
        <p className="text-sm tracking-[0.22em] text-muted">안내</p>
        <h1 className="mt-5 text-[clamp(2rem,5vw,3rem)] font-medium leading-[1.15] tracking-tight text-foreground">
          개인정보처리방침
        </h1>
        <div className="mt-6 h-px w-16 bg-foreground/80" />
        <p className="mt-6 text-pretty break-keep leading-8 text-muted">
          {business.name}은 견적 상담을 위해 꼭 필요한 정보만 받고, 받은 정보를
          「개인정보 보호법」에 따라 안전하게 다룹니다.
        </p>

        <div className="mt-12 grid gap-10">
          {sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-lg font-medium text-foreground">
                {section.title}
              </h2>
              <div className="mt-3 grid gap-2 text-pretty break-keep leading-7 text-muted [&_li]:ml-5 [&_li]:list-disc [&_ul]:grid [&_ul]:gap-1">
                {section.body}
              </div>
            </section>
          ))}
        </div>

        <p className="mt-14 border-t border-line pt-6 text-sm text-muted">
          시행일: {effectiveDate}
        </p>
        <Link
          href="/contact#quote"
          className="mt-8 inline-flex h-11 items-center bg-foreground px-5 text-sm text-white transition-all duration-300 hover:-translate-y-0.5 hover:opacity-85"
        >
          견적 요청으로 돌아가기
        </Link>
      </div>
    </main>
  );
}
