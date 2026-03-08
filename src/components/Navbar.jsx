import { AnimatePresence, motion } from 'framer-motion'
import { useState, useEffect } from 'react'

const links = [
  { label: 'About',   href: '#about' },
  { label: 'Work',    href: '#work' },
  { label: 'Process', href: '#process' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [activeHref, setActiveHref] = useState('#about')
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const sections = links
      .map(({ href }) => document.querySelector(href))
      .filter(Boolean)

    const fn = () => {
      setScrolled(window.scrollY > 60)

      const threshold = window.innerHeight * 0.35
      let current = links[0]?.href ?? '#about'

      sections.forEach((section, index) => {
        if (window.scrollY >= section.offsetTop - threshold) {
          current = links[index].href
        }
      })

      setActiveHref(current)
    }

    fn()
    window.addEventListener('scroll', fn)
    return () => window.removeEventListener('scroll', fn)
  }, [])

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [menuOpen])

  useEffect(() => {
    const closeMenu = () => {
      if (window.innerWidth > 768) setMenuOpen(false)
    }

    window.addEventListener('resize', closeMenu)
    return () => window.removeEventListener('resize', closeMenu)
  }, [])

  return (
    <>
      <motion.nav
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16,1,0.3,1] }}
        style={{
          position: 'fixed', top: 0, left: 0, right: 0,
          zIndex: 500,
          padding: '20px 5vw',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          transition: 'background 0.4s, border-color 0.4s',
          background: scrolled || menuOpen ? 'rgba(8,8,8,0.75)' : 'transparent',
          backdropFilter: scrolled || menuOpen ? 'blur(20px)' : 'none',
          borderBottom: scrolled || menuOpen ? '1px solid rgba(255,255,255,0.05)' : '1px solid transparent',
        }}
      >
        {/* logo */}
        <a href="#" style={{
          fontFamily: "'Syne', sans-serif",
          fontWeight: 800,
          fontSize: 18,
          letterSpacing: '-0.03em',
          color: 'var(--ink)',
        }}>
          FORMA
        </a>

        {/* center links */}
        <div className="nav-links" style={{ display: 'flex', gap: '2px' }}>
          {links.map(({ label, href }) => (
            <a key={label} href={href} style={{
              padding: '7px 18px',
              borderRadius: 999,
              fontSize: 13,
              fontWeight: 400,
              color: activeHref === href ? 'var(--ink)' : 'var(--ink-mid)',
              letterSpacing: '0.01em',
              transition: 'color 0.2s',
              position: 'relative',
              overflow: 'hidden',
            }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--ink)'}
              onMouseLeave={e => e.currentTarget.style.color = activeHref === href ? 'var(--ink)' : 'var(--ink-mid)'}
            >
              {activeHref === href && (
                <motion.span
                  layoutId="nav-active-pill"
                  transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                  style={{
                    position: 'absolute',
                    inset: 0,
                    borderRadius: 999,
                    background: 'linear-gradient(180deg, rgba(255,255,255,0.08), rgba(255,255,255,0.03))',
                    border: '1px solid rgba(201,169,110,0.24)',
                    boxShadow: '0 0 28px rgba(201,169,110,0.09), inset 0 1px 0 rgba(255,255,255,0.06)',
                  }}
                />
              )}
              <span style={{ position: 'relative', zIndex: 1 }}>{label}</span>
            </a>
          ))}
        </div>

        {/* cta */}
        <a className="nav-cta" href="#contact" style={{
          padding: '8px 20px',
          borderRadius: 999,
          border: '1px solid rgba(255,255,255,0.12)',
          fontSize: 13,
          fontWeight: 500,
          color: 'var(--ink)',
          letterSpacing: '0.02em',
          transition: 'border-color 0.2s, background 0.2s',
        }}
          onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.25)' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.12)' }}
        >
          Let's talk
        </a>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-controls="mobile-nav-panel"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMenuOpen((open) => !open)}
          style={{
            display: 'none',
            width: 44,
            height: 44,
            borderRadius: 999,
            border: '1px solid rgba(255,255,255,0.12)',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'var(--ink)',
            background: 'rgba(255,255,255,0.03)',
          }}
        >
          <span style={{ display: 'inline-flex', flexDirection: 'column', gap: 5 }}>
            <span style={{ width: 16, height: 1, background: 'currentColor', transform: menuOpen ? 'translateY(6px) rotate(45deg)' : 'none', transition: 'transform 0.25s ease' }} />
            <span style={{ width: 16, height: 1, background: 'currentColor', opacity: menuOpen ? 0 : 1, transition: 'opacity 0.2s ease' }} />
            <span style={{ width: 16, height: 1, background: 'currentColor', transform: menuOpen ? 'translateY(-6px) rotate(-45deg)' : 'none', transition: 'transform 0.25s ease' }} />
          </span>
        </button>
      </motion.nav>

      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-nav-panel"
            className="mobile-nav-panel glass"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: [0.16,1,0.3,1] }}
            style={{
              position: 'fixed',
              top: 72,
              left: '5vw',
              right: '5vw',
              zIndex: 490,
              padding: 16,
              borderRadius: 20,
              display: 'none',
              flexDirection: 'column',
              gap: 10,
              boxShadow: '0 20px 60px rgba(0,0,0,0.38)',
            }}
          >
            {links.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="mobile-nav-link"
                onClick={() => setMenuOpen(false)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '14px 16px',
                  borderRadius: 14,
                  color: activeHref === href ? 'var(--ink)' : 'var(--ink-mid)',
                  background: activeHref === href ? 'rgba(255,255,255,0.05)' : 'transparent',
                  border: activeHref === href ? '1px solid rgba(201,169,110,0.22)' : '1px solid transparent',
                }}
              >
                <span style={{ fontFamily: "'Syne', sans-serif", fontSize: 18, fontWeight: 700 }}>{label}</span>
                <span style={{ fontSize: 12, letterSpacing: '0.15em', textTransform: 'uppercase' }}>↗</span>
              </a>
            ))}

            <a
              href="#contact"
              className="mobile-nav-cta"
              onClick={() => setMenuOpen(false)}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                justifyContent: 'center',
                gap: 12,
                marginTop: 6,
                padding: '15px 18px',
                borderRadius: 999,
                background: 'var(--ink)',
                color: 'var(--bg)',
                fontFamily: "'Syne', sans-serif",
                fontWeight: 700,
                fontSize: 14,
              }}
            >
              Let's talk
              <span>↗</span>
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}

