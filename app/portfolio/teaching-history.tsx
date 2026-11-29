"use client";

import { useState } from "react";
import { teachingHistory } from "./cases";
import styles from "./teaching-history.module.css";

const filters = [
  { value: "all", label: "전체" },
  { value: "early", label: "유·초등" },
  { value: "school", label: "중·고·영재·특수" },
  { value: "business", label: "기업·AI" },
] as const;

type HistoryFilter = (typeof filters)[number]["value"];

export default function TeachingHistory({ galleryHref = "/about#field-gallery-title" }: { galleryHref?: string }) {
  const [filter, setFilter] = useState<HistoryFilter>("all");
  const entries = teachingHistory.filter((entry) => filter === "all" || entry.group === filter);

  return (
    <section className={`about-section ${styles.history}`} aria-labelledby="teaching-history-title">
      <div className={styles.heading}>
        <div>
          <p className="eyebrow">TEACHING EXPERIENCE</p>
          <h2 id="teaching-history-title">주요 출강 이력</h2>
          <p className="section-description">유아부터 학생, 산업 현장의 근로자와 기업 실무자까지. 대상의 일상과 업무에 맞춰 교육을 진행합니다.</p>
        </div>
        <a className="program-link" href={galleryHref}>교육 현장 사진 보기 <span aria-hidden="true">→</span></a>
      </div>
      <div className={styles.filters} role="group" aria-label="출강 대상 필터">
        {filters.map(({ value, label }) => (
          <button key={value} type="button" aria-pressed={filter === value} aria-controls="teaching-history-cards" onClick={() => setFilter(value)}>{label}</button>
        ))}
      </div>
      <p className={styles.count} role="status" aria-live="polite" aria-atomic="true">{filters.find((item) => item.value === filter)?.label} · {entries.length}개 분야</p>
      <ul id="teaching-history-cards" className={styles.cards}>
        {entries.map(({ id, field, institutions, topic }) => (
          <li key={id}>
            <p className={styles.field}>{field}</p>
            <h3>{institutions}</h3>
            <p>{topic}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}
