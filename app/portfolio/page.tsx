import { pageMetadata } from "../seo";
import Link from "next/link";
import { portfolioCases, teachingCases } from "./cases";
import TeachingHistory from "./teaching-history";

export const metadata = pageMetadata("/portfolio", "포트폴리오 | 현주에듀랩", "유치원·학교·기업의 주요 출강 이력과 현주에듀랩 홈페이지·교육자료 제작 사례를 소개합니다.");

export default function PortfolioPage() {
  return (
    <article className="shell section content-page">
      <p className="eyebrow">PORTFOLIO</p>
      <h1>포트폴리오</h1>
      <p className="page-lead">대상별 주요 출강 이력과 교육을 연결하는 제작 사례를 소개합니다.</p>
      <section className="about-section" aria-labelledby="teaching-cases-title">
        <h2 id="teaching-cases-title">대표 출강 사례</h2>
        <p className="section-description">학교안전·산업안전·기업 AI 분야의 출강 기관과 교육 주제를 살펴보세요.</p>
        <ul className="program-grid program-grid-detailed section-action">
          {teachingCases.map((item) => (
            <li key={item.slug} id={item.slug}>
              <p className="eyebrow">{item.category}</p>
              <h3><Link className="program-link" href={`/portfolio/${item.slug}`}>{item.title}</Link></h3>
              <p>{item.summary}</p>
              <dl className="program-details">
                <dt>교육 대상</dt><dd>{item.audience}</dd>
                <dt>주요 출강 기관</dt><dd>{item.history.institutions}</dd>
              </dl>
              <Link className="program-link section-action inline-flex min-h-11 items-center" href={`/portfolio/${item.slug}`}>{item.category} 상세 보기</Link>
            </li>
          ))}
        </ul>
      </section>
      <TeachingHistory />
      <section className="about-section" aria-labelledby="production-cases-title">
      <h2 id="production-cases-title">홈페이지·교육자료 제작 사례</h2>
      <p className="materials-note">아래는 출강 이력과 구분한 홈페이지·교육자료 제작 사례입니다.</p>
      <ul className="program-grid program-grid-detailed section-action">
        {portfolioCases.map((item) => (
          <li key={item.slug} id={item.slug}>
            <p className="eyebrow">{item.category}</p>
            <h2><Link className="program-link" href={`/portfolio/${item.slug}`}>{item.title}</Link></h2>
            <p className="case-status">{item.status}</p>
            <p>{item.summary}</p>
            <dl className="program-details">
              <dt>대상</dt><dd>{item.audience}</dd>
              <dt>현재 결과</dt><dd>{item.result}</dd>
            </dl>
            <Link className="program-link section-action inline-flex min-h-11 items-center" href={`/portfolio/${item.slug}`}>{item.category} 상세 보기</Link>
          </li>
        ))}
      </ul>
      </section>
      <section className="about-section" aria-labelledby="portfolio-next-title">
        <h2 id="portfolio-next-title">교육 의뢰를 준비하고 계신가요?</h2>
        <p>전문 분야와 교육 프로그램을 살펴보고 대상과 필요한 주제를 정리해보세요.</p>
        <div className="about-actions section-action">
          <Link className="program-link inline-flex min-h-11 items-center" href="/about">강사 소개 보기</Link>
          <Link className="button" href="/contact">강의 의뢰</Link>
        </div>
      </section>
    </article>
  );
}
