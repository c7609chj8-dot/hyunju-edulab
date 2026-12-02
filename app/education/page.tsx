import { pageMetadata } from "../seo";
import Link from "next/link";
import { programs } from "../programs";

export const metadata = pageMetadata("/education", "안전·환경·AI 교육 프로그램 | 현주에듀랩", "건설·산업안전, 학교안전, 환경, AI 활용 교육의 대상과 활동 예시를 확인하세요.");

export default function EducationPage() {
  return (
    <section className="shell section content-page">
      <p className="eyebrow">PROGRAMS</p>
      <h1>안전교육·AI 활용교육 프로그램</h1>
      <p className="page-lead">대상·핵심 주제·진행 방식을 비교하고, 상세페이지에서 교육 구성과 준비사항을 확인하세요.</p>
      <div className="about-actions section-action">
        <Link className="button" href="/contact">교육 구성 상담</Link>
      </div>
      <ul className="program-grid program-grid-detailed section-action">
        {programs.map(({ slug, name, detail, audience, activity, topics, delivery }) => (
          <li key={slug} id={slug}>
            <h2>{name}</h2>
            <p>{detail}</p>
            <dl className="program-details">
              <dt>교육 대상</dt>
              <dd>{audience}</dd>
              <dt>핵심 주제</dt>
              <dd>{topics.join(" · ")}</dd>
              <dt>진행 방식</dt>
              <dd>{delivery}</dd>
              <dt>활동 예시</dt>
              <dd>{activity}</dd>
            </dl>
            <Link className="program-link section-action inline-flex min-h-11 items-center" href={`/education/${slug}`}>{name} 상세 보기</Link>
          </li>
        ))}
      </ul>
      <Link className="button section-action" href="/contact">교육 프로그램 문의</Link>
    </section>
  );
}
