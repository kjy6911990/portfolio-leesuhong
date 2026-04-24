import { useEffect } from 'react'
import styles from './Toast.module.css'

export default function Toast({ message, visible, onHide }) {
  useEffect(() => {
    if (!visible) return
    const t = setTimeout(onHide, 2200)
    return () => clearTimeout(t)
  }, [visible, onHide])

  return (
    <div className={`${styles.toast} ${visible ? styles.show : ''}`}>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
        <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {message}
    </div>
  )
}
