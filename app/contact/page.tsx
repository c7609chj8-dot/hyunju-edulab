import { pageMetadata } from "../seo";
import ContactForm from "./contact-form";
import { programs } from "../programs";
import { digitalServices } from "../digital/services";
import { siteContact } from "../site-contact";

export const metadata = pageMetadata("/contact", "강의·교육 문의 | 현주에듀랩", "강의 일정과 교육 프로그램은 대표 이메일 또는 전화 상담으로 문의해 주세요.", false);

type ContactPageProps = { searchParams: Promise<{ program?: string | string[]; service?: string | string[] }> };

export default async function ContactPage({ searchParams }: ContactPageProps) {
  const { program, service } = await searchParams;
  const selectedProgram = typeof program === "string" ? programs.find((item) => item.slug === program) : undefined;
  const selectedService = !selectedProgram && typeof service === "string" ? digitalServices.find((item) => item.slug === service) : undefined;
  return (
    <section className="shell section content-page">
      <p className="eyebrow">CONTACT</p>
      <h1>강의·교육 문의</h1>
      <p className="page-lead">강의 일정과 교육 프로그램, 교육자료 제작·디지털 서비스는 대표 이메일 또는 전화로 문의해 주세요.</p>
      <section className="contact-callout" aria-labelledby="contact-email-heading">
        <h2 id="contact-email-heading">대표 이메일로 문의하기</h2>
        <p>교육 대상·희망 주제·일정과 회신받을 연락처를 적어 보내주세요.</p>
        <a className="contact-phone-link" href={siteContact.emailHref}>이메일 문의</a>
        <p>{siteContact.email}</p>
        <p className="contact-callout-note">이메일 문의 버튼을 누르면 기기에 설정된 메일 앱이 열립니다. 메일 앱을 사용하지 않는 경우 위 주소를 복사해 이용 중인 메일에서 보내주세요. 민감한 개인정보는 보내지 마세요.</p>
      </section>
      <section className="contact-callout" aria-labelledby="contact-phone-heading">
        <h2 id="contact-phone-heading">전화로 문의하기</h2>
        <p>교육 대상·희망 주제·일정을 알려주시면 상담에 도움이 됩니다.</p>
        <a className="contact-phone-link" href={siteContact.phoneHref}>
          <span>전화 상담</span>
        </a>
        <p className="contact-callout-note">전화 상담 버튼을 누르면 기기의 전화 앱 또는 연결 가능한 통화 프로그램을 열 수 있습니다.</p>
      </section>
      <details className="contact-example">
        <summary>양식 미리보기 (전송·접수되지 않음)</summary>
        <p id="contact-preview" className="contact-preview">
          아래 양식은 입력 형식만 확인하는 예시이며 전송·저장되지 않습니다. 실제 문의는 위 대표 이메일 또는 전화 상담을 이용해 주세요. 예시에는 실제 개인정보를 입력하지 마세요.
        </p>
        <ContactForm key={selectedProgram ? `program-${selectedProgram.slug}` : selectedService ? `service-${selectedService.slug}` : "general"} initialProgramSlug={selectedProgram?.slug ?? ""} initialInquiryType={selectedService?.inquiryType ?? ""} />
      </details>
    </section>
  );
}
