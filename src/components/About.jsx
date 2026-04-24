import { useFadeIn } from '../hooks/useFadeIn'
import styles from './About.module.css'
import profileImg from '../assets/images/이수홍.jpg'

export default function About() {
  const ref = useFadeIn()

  return (
    <section id="about" ref={ref}>
      <div className={styles.sectionLabel}>INTRODUCTION</div>
      <div className="container">
        <div className={styles.grid}>

          {/* 왼쪽: 프로필 카드 */}
          <div className={`${styles.profileWrap} fade-in`}>
            <div className={styles.phoneCard}>
              <div className={styles.photoArea}>
                <img src={profileImg} alt="이수홍 프로필" className={styles.photo} />
              </div>
              <div className={styles.profileInfo}>
                <p className={styles.profileName}>이수홍</p>
                <p className={styles.profileContact}>010-9411-4776</p>
                <p className={styles.profileContact}>gampo199076@gmail.com</p>
                <div className={styles.aboutBtn}>about me</div>
              </div>
            </div>
          </div>

          {/* 오른쪽: 스펙 */}
          <div className={styles.specWrap}>
            <div className={`${styles.specBlock} fade-in fade-in-delay-1`}>
              <h3 className={styles.specTitle}>교육</h3>
              <div className={styles.specRow}>
                <div className={styles.specLeft}>
                  <span className={styles.dot}>●</span>
                  신한대학교 미디어영상학과 (휴학)
                </div>
                <span className={styles.specDate}>2020.03 ~ 2026.01</span>
              </div>
            </div>

            <div className={`${styles.specBlock} fade-in fade-in-delay-2`}>
              <h3 className={styles.specTitle}>자격</h3>
              {[
                { name: 'GAIQ', date: '2025. 11' },
                { name: '스프레드시트실무 2급', date: '2024. 05' },
                { name: '텔레마케팅관리사', date: '2022. 09' },
              ].map((c) => (
                <div key={c.name} className={styles.specRow}>
                  <div className={styles.specLeft}>
                    <span className={styles.dot}>●</span>
                    {c.name}
                  </div>
                  <span className={styles.specDate}>{c.date}</span>
                </div>
              ))}
            </div>

            <div className={`${styles.specBlock} fade-in fade-in-delay-3`}>
              <h3 className={styles.specTitle}>수상</h3>
              <div className={styles.specRow}>
                <div className={styles.specLeft}>
                  <span className={styles.dot}>●</span>
                  <span>
                    신한대학교 교수학습센터 장려상<br />
                    <span className={styles.specSub}>Learn UP 신한스터디 그룹</span>
                  </span>
                </div>
                <span className={styles.specDate}>2024. 06. 25</span>
              </div>
            </div>

            <div className={`${styles.specBlock} fade-in fade-in-delay-4`}>
              <h3 className={styles.specTitle}>핵심역량</h3>
              {[
                '콘텐츠 기획',
                '카피라이팅',
                'SNS 채널 운영',
                'Meta 광고',
                '캠페인 성과리포트',
                '클라이언트 커뮤니케이션',
              ].map((s) => (
                <div key={s} className={styles.specRow}>
                  <div className={styles.specLeft}>
                    <span className={styles.dot}>●</span>
                    {s}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
