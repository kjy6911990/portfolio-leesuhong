import { useState, useEffect } from 'react'
import { useActiveSection } from '../hooks/useActiveSection'
import styles from './Navbar.module.css'

const NAV_LINKS = [
  { label: 'About', href: 'about' },
  { label: 'Work', href: 'work' },
  { label: 'Projects', href: 'projects' },
  { label: 'Copywriting', href: 'copywriting' },
  { label: 'Contact', href: 'contact' },
]

const SECTION_IDS = ['hero', 'about', 'work', 'projects', 'copywriting', 'contact']

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleNav = (e, id) => {
    e.preventDefault()
    setMenuOpen(false)
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <nav className={`${styles.nav} ${scrolled ? styles.scrolled : ''}`}>
      <div className={styles.inner}>
        <a href="#hero" className={styles.logo} onClick={(e) => handleNav(e, 'hero')}>
          Portfolio
        </a>

        <ul className={`${styles.links} ${menuOpen ? styles.open : ''}`}>
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <a
                href={`#${link.href}`}
                onClick={(e) => handleNav(e, link.href)}
                className={active === link.href ? styles.activeLink : ''}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#hero" className={styles.name} onClick={(e) => handleNav(e, 'hero')}>
          LEE SU HONG
        </a>

        <button
          className={`${styles.hamburger} ${menuOpen ? styles.active : ''}`}
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="메뉴 열기"
        >
          <span />
          <span />
          <span />
        </button>
      </div>
    </nav>
  )
}
