import Link from "next/link";
import type { TeachingCase } from "./cases";

export default function TeachingCaseDetail({ item }: { item: TeachingCase }) {
  return (
    <article className="shell section content-page case-detail">
      <Link className="program-link inline-flex min-h-11 items-center" href={`/portfolio#${item.slug}`}>포트폴리오 목록으로</Link>
      <p className="eyebrow section-action">{item.category}</p>
      <h1>{item.title}</h1>
      <p className="page-lead">{item.summary}</p>
      <section className="content-section" aria-labelledby="case-history">
        <h2 id="case-history">출강 기관과 교육 대상</h2>
        <dl className="program-details">
          <dt>주요 출강 기관</dt><dd>{item.history.institutions}</dd>
          <dt>교육 대상</dt><dd>{item.audience}</dd>
          <dt>출강 이력의 교육 주제</dt><dd>{item.history.topic}</dd>
        </dl>
      </section>
      <section className="content-section" aria-labelledby="case-focus">
        <h2 id="case-focus">교육 초점</h2>
        <p>{item.focus}</p>
      </section>
      <section className="content-section" aria-labelledby="case-example">
        <h2 id="case-example">교육 구성 예시</h2>
        <p className="materials-note">아래는 교육 상담을 위한 구성 예시입니다. 위 기관에서 진행한 개별 차시의 기록이 아니며, 대상·시간·환경에 따라 협의합니다.</p>
        <ol className="topic-list">{item.example.map((activity) => <li key={activity}>{activity}</li>)}</ol>
      </section>
      <section className="content-section" aria-labelledby="case-materials">
        <h2 id="case-materials">자료와 공개 범위</h2>
        <p>현재는 출강 기관·대상·교육 주제를 소개합니다. 개별 기관의 교안·참여자 정보·후기는 공개하지 않으며, 원본 교안 다운로드는 제공하지 않습니다.</p>
        <p>교육자료의 종류·형식·제공 범위와 이용 조건은 교육 상담에서 사전 협의합니다.</p>
      </section>
      <section className="content-section" aria-labelledby="case-next">
        <h2 id="case-next">교육 구성과 현장 살펴보기</h2>
        <ul className="case-links">
          <li><Link className="program-link inline-flex min-h-11 items-center" href={`/education/${item.program}`}>관련 교육 프로그램 보기</Link></li>
          <li><Link className="program-link inline-flex min-h-11 items-center" href="/about#field-gallery-title">교육 현장 사진 모아보기</Link></li>
        </ul>
        <p className="materials-note">현장 사진은 여러 교육 현장을 모은 갤러리이며, 이 페이지의 특정 기관과 일대일로 대응하는 사진은 아닙니다.</p>
      </section>
      <div className="about-actions section-action">
        <Link className="button" href={`/contact?program=${item.program}`}>이 교육 강의·교육 문의</Link>
        <Link className="program-link inline-flex min-h-11 items-center" href="/portfolio#teaching-history-title">전체 출강 이력 보기</Link>
      </div>
    </article>
  );
}
