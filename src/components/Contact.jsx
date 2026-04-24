import { useState, useCallback } from 'react'
import { useFadeIn } from '../hooks/useFadeIn'
import Toast from './Toast'
import styles from './Contact.module.css'

const EMAIL = 'gampo199076@gmail.com'

export default function Contact() {
  const ref = useFadeIn()
  const [toastVisible, setToastVisible] = useState(false)

  const handleCopy = useCallback(async (e) => {
    e.preventDefault()
    try {
      await navigator.clipboard.writeText(EMAIL)
      setToastVisible(true)
    } catch {
      // clipboard API 실패 시 fallback
      const ta = document.createElement('textarea')
      ta.value = EMAIL
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
      setToastVisible(true)
    }
  }, [])

  return (
    <>
      <section id="contact" ref={ref} style={{ position: 'relative' }}>
        <div className={styles.sectionLabel}>CONTACT</div>
        <div className="container">
          <div className={styles.inner}>
            <div className="fade-in">
              <h2 className={styles.title}>Contact</h2>
            </div>

            <p className={`${styles.desc} fade-in fade-in-delay-1`}>
              새로운 기회, 협업 제안 또는 궁금한 점이 있으시면 언제든지 연락주세요.
            </p>

            <div className={`${styles.links} fade-in fade-in-delay-2`}>
              {/* 이메일: 클릭 시 클립보드 복사 */}
              <button className={styles.link} onClick={handleCopy} title="클릭하면 이메일이 복사됩니다">
                <span className={styles.linkIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="m22 6-10 7L2 6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span>{EMAIL}</span>
                <span className={styles.copyHint}>클릭하여 복사</span>
              </button>

              <a href="tel:01094114776" className={styles.link}>
                <span className={styles.linkIcon}>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span>010-9411-4776</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Thank You 마무리 */}
      <div className={styles.thankYou}>
        <p className={styles.adEnd}>AD AND END</p>
        <h2 className={styles.thankText}>Thank You</h2>
      </div>

      <Toast
        message="복사됨!"
        visible={toastVisible}
        onHide={() => setToastVisible(false)}
      />
    </>
  )
}
