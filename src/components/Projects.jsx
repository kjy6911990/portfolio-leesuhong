import { useState, useEffect, useRef } from 'react'
import styles from './Projects.module.css'
import genius1 from '../assets/images/지니어스1.png'
import genius2 from '../assets/images/지니어스2.png'
import genius3 from '../assets/images/지니어스3.jpg'
import maxvape1 from '../assets/images/맥스베이프1.png'
import maxvape2 from '../assets/images/맥스베이프2.png'
import bidding1 from '../assets/images/비딩어게인1.png'
import bidding2 from '../assets/images/비딩어게인2.png'
import bidding3 from '../assets/images/비딩어게인3.png'
import bidding4 from '../assets/images/비딩어게인4.png'

const projects = [
  {
    id: 1,
    title: '지니어스코리아 인턴 콘텐츠 운영',
    tag: '디지털 마케팅 대행사 인턴십',
    images: [
      { src: genius1, file: '지니어스1.png' },
      { src: genius2, file: '지니어스2.png' },
      { src: genius3, file: '지니어스3.jpg' },
    ],
    tasks: [
      { num: '01', name: '소셜 모니터링', desc: '채널 데일리 반응\n데이터 수집 및 분석' },
      { num: '02', name: '콘텐츠 운영', desc: '게시물 업로드\n세팅 및 배포' },
      { num: '03', name: '제안서 작성', desc: '클라이언트 미팅\n자료, 제안서 지원' },
      { num: '04', name: '성과 리포트', desc: '월간 캠페인\n결과 분석 보고' },
    ],
    insights: [
      '데이터 모니터링으로 콘텐츠 성과를 수치로 읽는 훈련',
      '월간 캠페인 리포트 - 데이터를 단순 집계가 아닌 인사이트로 전환',
      '클라이언트 제안서 작성 참여로 브랜드별 커뮤니케이션 전략 차이 이해',
    ],
  },
  {
    id: 2,
    title: '비딩어게인 – 모의 제안서 작성',
    tag: '광고 동아리',
    images: [
      { src: bidding1, file: '비딩어게인1.png' },
      { src: bidding2, file: '비딩어게인2.png' },
      { src: bidding3, file: '비딩어게인3.png' },
      { src: bidding4, file: '비딩어게인4.png' },
    ],
    tasks: [],
    insights: [
      '실제 광고 비딩 환경을 가장한 모의 제안서를 작성하며',
      '클라이언트 설득 로직과 커뮤니케이션 구조를 체계적으로 훈련',
    ],
  },
  {
    id: 3,
    title: '맥스베이프 인스타그램 채널 및 블로그 운영',
    tag: '전자담배 매장 매니저 아르바이트',
    images: [
      { src: maxvape1, file: '맥스베이프1.png' },
      { src: maxvape2, file: '맥스베이프2.png' },
    ],
    tasks: [],
    insights: [
      '전자담배 신상 액상 홍보를 위한 후기 형식의 홍보 콘텐츠 발행',
      '구매하지 않고는 맛을 볼 수 없는 액상의 특수성으로 인해 최대한 블로그의 글로 맛을 전달하도록 알기 쉽게 작성',
      '핵심 키워드 상위노출을 통해 블로그 포스팅으로 매장 문의와 월 매출 10% 증가 달성',
    ],
  },
]

function ProjectItem({ project, index }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          entry.target.classList.add(styles.visible)
          observer.unobserve(entry.target)
        }
      },
      { threshold: 0.1 }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={ref}
      className={styles.item}
      style={{ transitionDelay: `${index * 0.1}s` }}
    >
      <div
        className={`${styles.header} ${open ? styles.headerOpen : ''}`}
        onClick={() => setOpen(!open)}
      >
        <div className={styles.headerLeft}>
          <span className={styles.tag}>{project.tag}</span>
          <h2 className={styles.title}>{project.title}</h2>
        </div>
        <span className={`${styles.toggle} ${open ? styles.toggleOpen : ''}`}>
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
            <path d="M6 9l6 6 6-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
      </div>

      <div className={`${styles.body} ${open ? styles.bodyOpen : ''}`}>
        <div className={styles.bodyInner}>
          {project.tasks.length > 0 && (
            <div className={styles.taskGrid}>
              {project.tasks.map((t) => (
                <div key={t.num} className={styles.taskBox}>
                  <span className={styles.taskNum}>{t.num}</span>
                  <p className={styles.taskName}>{t.name}</p>
                  <p className={styles.taskDesc}>{t.desc}</p>
                </div>
              ))}
            </div>
          )}

          <div className={styles.insightRow}>
            <div className={styles.insightBlock}>
              <h3 className={styles.insightTitle}>주요 성과 및 인사이트</h3>
              {project.insights.map((ins) => (
                <p key={ins} className={styles.insightItem}>{ins}</p>
              ))}
            </div>
          </div>

          {project.images.length > 0 && (
            <div className={`${styles.imageGrid} ${styles[`cols${project.images.length}`]}`}>
              {project.images.map((img) => (
                <div key={img.file} className={styles.imageWrap}>
                  <img src={img.src} alt={img.file} className={styles.projectImage} />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Projects() {
  return (
    <section id="projects" style={{ position: 'relative' }}>
      <div className={styles.sectionLabel}>PROJECT DETAILS</div>
      <div className="container">
        {projects.map((p, i) => (
          <ProjectItem key={p.id} project={p} index={i} />
        ))}
      </div>
    </section>
  )
}
