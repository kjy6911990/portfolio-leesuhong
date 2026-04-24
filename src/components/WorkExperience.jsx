import { useFadeIn } from '../hooks/useFadeIn'
import styles from './WorkExperience.module.css'

const experiences = [
  {
    name: '지니어스 코리아',
    period: '2025.12 ~ 2026.02',
    tasks: ['SNS 채널 운영 및 콘텐츠 기획', '캠페인 결과 리포트 및 성과 분석', '클라이언트 제안서 작성'],
    align: 'left',
  },
  {
    name: '맥스베이프 전자담배',
    period: '2023.03 ~ 2024.12',
    tasks: ['매장 블로그 운영', '제품 소개 영상 제작'],
    align: 'right',
  },
  {
    name: '좌수영 바게트 버거',
    period: '2022.11 ~ 2023.01',
    tasks: ['매장 SNS 콘텐츠 업로드 및 제작'],
    align: 'left',
  },
]

export default function WorkExperience() {
  const ref = useFadeIn()

  return (
    <section id="work" ref={ref}>
      <div className={styles.sectionLabel}>WORK EXPERIENCE</div>
      <div className="container">
        <div className={styles.list}>
          {experiences.map((exp, i) => (
            <div
              key={exp.name}
              className={`${styles.item} ${exp.align === 'right' ? styles.right : ''} fade-in fade-in-delay-${i + 1}`}
            >
              <h2 className={styles.company}>{exp.name}</h2>
              <p className={styles.period}>{exp.period}</p>
              <ul className={styles.tasks}>
                {exp.tasks.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
