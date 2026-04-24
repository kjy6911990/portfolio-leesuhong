import { useState } from 'react'
import styles from './ImagePlaceholder.module.css'

export default function ImagePlaceholder({ src, alt, filename, className }) {
  const [error, setError] = useState(false)

  if (!error && src) {
    return (
      <img
        src={src}
        alt={alt}
        className={`${styles.img} ${className || ''}`}
        onError={() => setError(true)}
      />
    )
  }

  return (
    <div className={`${styles.placeholder} ${className || ''}`}>
      <svg width="32" height="32" viewBox="0 0 24 24" fill="none" className={styles.icon}>
        <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5" />
        <circle cx="8.5" cy="8.5" r="1.5" fill="currentColor" />
        <path d="M21 15l-5-5L5 21" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className={styles.filename}>{filename || alt}</span>
    </div>
  )
}
