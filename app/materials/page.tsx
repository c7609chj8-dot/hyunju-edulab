import { pageMetadata } from "../seo";
import MaterialsSearch from "./materials-search";
import { Suspense } from "react";

export const metadata = pageMetadata("/materials", "교육자료실 | 현주에듀랩", "환경·학교안전·AI 교육의 학습 목표와 활동 예시, 자원순환 활동지와 AI 문서 작성 실습 샘플을 살펴보세요.");

export default function MaterialsPage() {
  return (
    <section className="shell section content-page">
      <p className="eyebrow">MATERIALS</p>
      <h1>교육자료실</h1>
      <p className="page-lead">안전·환경·AI 교육의 학습 목표와 활동 예시를 주제별로 확인하세요.</p>
      <p className="materials-note">환경 활동지와 AI 문서 작성 실습은 웹 미리보기와 텍스트 샘플 다운로드를 제공합니다. 샘플은 홈페이지용으로 새로 작성했으며 실제 출강 교안은 공개하지 않습니다.</p>
      <Suspense fallback={<p role="status">교육자료 검색을 준비하고 있습니다.</p>}><MaterialsSearch /></Suspense>
    </section>
  );
}
