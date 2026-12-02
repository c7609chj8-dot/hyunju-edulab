import { pageMetadata } from "../seo";
import Link from "next/link";

export const metadata = pageMetadata("/insights", "소식·정보 | 현주에듀랩", "현주에듀랩의 홈페이지 구축과 교육자료 안내를 확인하세요.");

export default function InsightsPage() {
  return (
    <section className="shell section content-page">
      <p className="eyebrow">INSIGHTS</p>
      <h1>소식·정보</h1>
      <p className="page-lead">홈페이지 이용 안내와 교육자료 준비 소식을 전합니다.</p>
      <ul className="program-grid program-grid-detailed">
        <li>
          <p className="eyebrow">이용 안내</p>
          <h2>이메일·전화로 교육 문의하기</h2>
          <p>교육 대상·희망 주제·일정과 회신받을 연락처를 대표 이메일로 보내거나 전화로 상담해 주세요. 홈페이지의 문의 버튼을 누르는 것만으로 접수나 예약이 확정되지는 않습니다.</p>
          <Link className="program-link section-action inline-block" href="/contact">문의 방법 보기</Link>
        </li>
        <li>
          <p className="eyebrow">자료 소식</p>
          <h2>안전·환경·AI 교육자료와 학습용 샘플</h2>
          <p>탄소중립·자원순환, 교통안전, AI 문서 작성 자료를 주제와 분야로 검색할 수 있습니다. 환경 활동지와 AI 실습은 웹 미리보기와 텍스트 다운로드를 제공하며, 실제 출강 교안과 구분한 학습용 샘플입니다.</p>
          <Link className="program-link section-action inline-block" href="/materials">자료 목록 보기</Link>
        </li>
      </ul>
    </section>
  );
}
