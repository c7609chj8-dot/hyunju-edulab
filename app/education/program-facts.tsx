import { programs, programConsultation } from "../programs";
import styles from "./program-facts.module.css";

export default function ProgramFacts({ program }: { program: (typeof programs)[number] }) {
  const facts = [
    ["교육 대상", program.audience],
    ["핵심 주제", program.topics.join(" · ")],
    ["진행 방식", program.delivery],
    ["공간·장비", program.environment],
    ["시간·차시", programConsultation.duration],
    ["참여 인원", programConsultation.participants],
    ["제공 자료", programConsultation.materials],
    ["비용 안내", programConsultation.cost],
  ];

  return (
    <section className="about-section" aria-labelledby="program-facts-title">
      <h2 id="program-facts-title">교육 구성 한눈에 보기</h2>
      <table className={styles.facts}>
        <caption>{program.name} 교육 구성 예시와 사전 협의 항목</caption>
        <tbody>
          {facts.map(([label, value]) => (
            <tr key={label}><th scope="row">{label}</th><td>{value}</td></tr>
          ))}
        </tbody>
      </table>
    </section>
  );
}
