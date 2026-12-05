import { StrictMode, useEffect } from 'react'
import { Footer, Header, QuickContact } from './components/Layout'
import About from './pages/About'
import Contact from './pages/Contact'
import Fleet from './pages/Fleet'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Tours from './pages/Tours'

export const pages = {
  '/': Home,
  '/tours/': Tours,
  '/fleet/': Fleet,
  '/about/': About,
  '/contact/': Contact,
}

export function normalizePathname(rawPath) {
  return (rawPath || '/').replace(/index\.html$/, '').replace(/\/?$/, '/')
}

function syncSeoHeadUrls(pathname) {
  if (!pages[pathname]) return
  const canonicalUrl = window.location.origin + pathname
  let canonical = document.querySelector('link[rel="canonical"]')
  if (!canonical) {
    canonical = document.createElement('link')
    canonical.setAttribute('rel', 'canonical')
    document.head.appendChild(canonical)
  }
  canonical.setAttribute('href', canonicalUrl)

  let ogUrl = document.querySelector('meta[property="og:url"]')
  if (!ogUrl) {
    ogUrl = document.createElement('meta')
    ogUrl.setAttribute('property', 'og:url')
    document.head.appendChild(ogUrl)
  }
  ogUrl.setAttribute('content', canonicalUrl)

  for (const selector of ['meta[property="og:image"]', 'meta[name="twitter:image"]']) {
    const tag = document.querySelector(selector)
    const val = tag?.getAttribute('content')
    if (val && val.startsWith('/')) {
      tag.setAttribute('content', window.location.origin + val)
    }
  }
}

export function App({ pathname = '/' }) {
  const CurrentPage = pages[pathname] || NotFound

  useEffect(() => {
    syncSeoHeadUrls(pathname)
    const prefersReducedMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    const scrollBehavior = prefersReducedMotion ? 'auto' : 'smooth'

    const hash = window.location.hash
    if (hash === '#about-us' && pathname === '/') {
      window.location.replace('/about/')
      return undefined
    }
    if (hash === '#main') {
      document.getElementById('main')?.focus()
    } else if (hash) {
      try {
        const targetId = decodeURIComponent(hash.slice(1))
        document.getElementById(targetId)?.scrollIntoView({ behavior: scrollBehavior })
      } catch {
        // Ignore malformed URL hash values
      }
    }

    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') {
      return undefined
    }

    const revealTargets = Array.from(
      document.querySelectorAll(
        'main .section, main .quote-section, main .about-story, main .fleet-teaser, main .policy-box, main .contact-grid, main .fleet-showcase, main .tour-card, main .info-card',
      ),
    )

    const revealInView = () => {
      const thresholdY = window.innerHeight * 0.94
      revealTargets.forEach((el) => {
        if (el.getAttribute('data-reveal') === 'visible') return
        if (el.getBoundingClientRect().top <= thresholdY) {
          el.setAttribute('data-reveal', 'visible')
        }
      })
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute('data-reveal', 'visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { rootMargin: '0px 0px -36px 0px', threshold: 0.04 },
    )

    revealTargets.forEach((el) => {
      if (el.getBoundingClientRect().top <= window.innerHeight * 0.94) {
        el.setAttribute('data-reveal', 'visible')
      } else {
        el.setAttribute('data-reveal', 'pending')
        observer.observe(el)
      }
    })

    window.addEventListener('scroll', revealInView, { passive: true })
    window.addEventListener('hashchange', revealInView)

    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', revealInView)
      window.removeEventListener('hashchange', revealInView)
    }
  }, [pathname])

  return (
    <>
      <Header pathname={pathname} />
      <main id="main" tabIndex={-1}>
        <CurrentPage />
      </main>
      <Footer />
      <QuickContact />
    </>
  )
}

export function renderAppMarkup(pathname) {
  return (
    <StrictMode>
      <App pathname={pathname} />
    </StrictMode>
  )
}
