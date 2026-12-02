import { materialSamples, sampleNotice, sampleUsage } from "./samples";
import styles from "./material-sample.module.css";

export default function MaterialSample({ slug }: { slug: string }) {
  const sample = materialSamples.find((item) => item.slug === slug);
  if (!sample) return null;
  return (
    <section className="content-section" aria-labelledby="material-sample-title">
      <p className="eyebrow">학습용 샘플</p>
      <h2 id="material-sample-title">{sample.title}</h2>
      <p className="materials-note">{sampleNotice}</p>
      <div className="section-action">
        <a className="button" href={`/materials/${sample.slug}/sample`} download>학습용 샘플 다운로드 (.txt)</a>
        <p className="materials-help">회원가입 없이 다운로드할 수 있는 UTF-8 텍스트 파일입니다. 아래 미리보기와 내용이 같습니다.</p>
      </div>
      <div className={styles.sections}>
        {sample.sections.map(({ title, body }) => (
          <section key={title} className={styles.card}>
            <h3>{title}</h3>
            <p className={styles.text}>{body}</p>
          </section>
        ))}
      </div>
      <p className="materials-note section-action">{sampleUsage}</p>
    </section>
  );
}
