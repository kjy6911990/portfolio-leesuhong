import { useEffect, useState, useRef } from 'react'
import styles from './Hero.module.css'

const FULL_TEXT = '광이 날때까지 고민하다'
// 빨간 글자 인덱스: 0(광), 8(고)
const RED_IDX = new Set([0, 8])

export default function Hero() {
  const [displayed, setDisplayed] = useState('')
  const [cursor, setCursor] = useState(true)
  const [done, setDone] = useState(false)
  const adRef = useRef(null)

  // AD AND END fade-in
  useEffect(() => {
    const t = setTimeout(() => adRef.current?.classList.add('visible'), 300)
    return () => clearTimeout(t)
  }, [])

  // 타이핑 효과
  useEffect(() => {
    let i = 0
    const start = setTimeout(() => {
      const interval = setInterval(() => {
        i++
        setDisplayed(FULL_TEXT.slice(0, i))
        if (i >= FULL_TEXT.length) {
          clearInterval(interval)
          setDone(true)
        }
      }, 90)
      return () => clearInterval(interval)
    }, 800)
    return () => clearTimeout(start)
  }, [])

  // 커서 깜빡임
  useEffect(() => {
    const interval = setInterval(() => setCursor((v) => !v), 530)
    return () => clearInterval(interval)
  }, [])

  const scrollToNext = () => {
    document.querySelector('#about')?.scrollIntoView({ behavior: 'smooth' })
  }

  const renderText = () =>
    displayed.split('').map((char, i) => (
      <span key={i} className={RED_IDX.has(i) ? styles.red : ''}>
        {char}
      </span>
    ))

  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.content}>
        <p ref={adRef} className={`${styles.adAndEnd} fade-in`}>
          AD AND END
        </p>
        <h1 className={styles.headline}>
          {renderText()}
          <span className={`${styles.cursor} ${!cursor || done ? styles.cursorHide : ''}`}>
            |
          </span>
        </h1>
      </div>

      <button className={styles.scrollBtn} onClick={scrollToNext} aria-label="아래로 스크롤">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
          <path d="M12 5v14M5 12l7 7 7-7" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </button>
    </section>
  )
}
