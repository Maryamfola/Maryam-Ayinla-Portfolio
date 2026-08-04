import { useEffect, useRef, useState } from 'react'
import { Download, Menu, X } from './Icon'
import { navigation, profile } from '../data/portfolio'

export function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const toggleRef = useRef<HTMLButtonElement>(null)
  const firstLinkRef = useRef<HTMLAnchorElement>(null)

  useEffect(() => {
    if (!isOpen) return

    firstLinkRef.current?.focus()
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
        toggleRef.current?.focus()
      }
    }

    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [isOpen])

  const closeMenu = () => setIsOpen(false)

  return (
    <header className="site-header">
      <div className="container site-header__inner">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Maryam Ayinla — go to home">
          <span className="brand__mark" aria-hidden="true">MA</span>
          <span className="brand__name">Maryam Ayinla</span>
        </a>

        <button
          ref={toggleRef}
          className="menu-toggle"
          type="button"
          aria-expanded={isOpen}
          aria-controls="primary-navigation"
          aria-label={isOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setIsOpen((current) => !current)}
        >
          {isOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
        </button>

        <nav
          id="primary-navigation"
          className={`primary-nav${isOpen ? ' primary-nav--open' : ''}`}
          aria-label="Primary navigation"
        >
          <ul>
            {navigation.map((item, index) => (
              <li key={item.href}>
                <a
                  ref={index === 0 ? firstLinkRef : undefined}
                  href={item.href}
                  onClick={closeMenu}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <a className="button button--small" href={profile.resumePath} download="Maryam_Ayinla_Resume.pdf" onClick={closeMenu}>
            <Download aria-hidden="true" size={17} />
            Download Résumé
          </a>
        </nav>
      </div>
    </header>
  )
}
