import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ArrowUpRight, BusFront, MapPin, Menu, Phone, X } from 'lucide-react'
import { WhatsAppIcon } from './Shared'
import {
  contactPerson,
  enquiryFor,
  imagePath,
  navigation,
  phone,
  secondaryPhone,
  secondaryTelephone,
  serviceRegion,
  telephone,
  tourCategories,
  whatsappFor,
} from '../data'

export function Brand() {
  return (
    <a href="/" className="brand" aria-label="Swara Tours and Travels home">
      <img src={imagePath('swara-logo')} alt="" width="49" height="49" />
      <span>
        <strong>Swara</strong>
        <small>Tours &amp; Travels</small>
      </span>
    </a>
  )
}

export function Header({ pathname }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const headerRef = useRef(null)
  const menuButtonRef = useRef(null)

  useEffect(() => {
    if (!menuOpen) return undefined

    function handlePointerDown(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMenuOpen(false)
      }
    }

    const mediaQuery = window.matchMedia('(min-width: 768px)')
    function handleMediaChange(event) {
      if (event.matches) setMenuOpen(false)
    }

    document.addEventListener('pointerdown', handlePointerDown)
    mediaQuery.addEventListener('change', handleMediaChange)
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown)
      mediaQuery.removeEventListener('change', handleMediaChange)
    }
  }, [menuOpen])

  function closeOnEscape(event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false)
      menuButtonRef.current?.focus()
    }
  }

  return (
    <header ref={headerRef} className="site-header" onKeyDown={closeOnEscape}>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="shell header-inner">
        <Brand />
        <button
          ref={menuButtonRef}
          type="button"
          className="menu-toggle"
          aria-expanded={menuOpen}
          aria-controls="primary-nav"
          aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <nav id="primary-nav" aria-label="Main navigation" className={'main-nav' + (menuOpen ? ' open' : '')}>
          {navigation.map(({ href, label }) => (
            <a key={href} href={href} aria-current={href === pathname ? 'page' : undefined}>
              {label}
            </a>
          ))}
          <a className="mobile-call" href={telephone}>
            <Phone size={15} aria-hidden="true" /> {phone}
          </a>
          <a className="mobile-call" href={secondaryTelephone}>
            <Phone size={15} aria-hidden="true" /> {secondaryPhone}
          </a>
        </nav>
        <div className="header-call-group">
          <a className="header-call" href={telephone}>
            <Phone size={14} aria-hidden="true" /> <span>{phone}</span>
          </a>
          <a className="header-call header-call-secondary" href={secondaryTelephone}>
            <Phone size={14} aria-hidden="true" /> <span>{secondaryPhone}</span>
          </a>
        </div>
      </div>
    </header>
  )
}

export function Footer() {
  const defaultWhatsapp = whatsappFor('Hello Swara Tours & Travels, I would like to enquire about a tour or vehicle booking.')

  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-main">
          <div className="footer-identity">
            <h2>Swara Tours &amp; Travels</h2>
            <p className="footer-tagline">Your Journey, Our Priority</p>
            <p>
              All types of cars &amp; buses (13 to 49-seater luxury), Dev Darshan yatras, corporate, group &amp;
              tour bookings with All-India pickup &amp; drop.
            </p>
            <p className="footer-location">
              <MapPin size={15} aria-hidden="true" /> {serviceRegion}
            </p>
          </div>
          <div className="footer-services">
            <h3>Tour bookings</h3>
            <ul>
              {tourCategories.filter(({ id }) => id !== 'all').map(({ id, category }) => (
                <li key={id}>
                  <a href={'/tours/?type=' + id}>{category}</a>
                </li>
              ))}
              <li>
                <a href="/tours/#custom-services">Corporate &amp; group tours</a>
              </li>
            </ul>
          </div>
          <div className="footer-services footer-services-list">
            <h3>Services</h3>
            <ul>
              {[
                { label: 'Tempo Traveller on Rent in Pune', trip: '17-Seater Bus' },
                { label: '13 Seater Tempo Traveller on Rent', trip: '13-Seater Bus' },
                { label: '17 Seater Bus on Rent in Pune', trip: '17-Seater Bus' },
                { label: '20 Seater Bus on Rent in Pune', trip: '20-Seater Bus' },
                { label: '32 Seater Bus Rent in Pune', trip: '32-Seater Bus' },
                { label: '40 Seater Bus on Rent in Pune', trip: '40-Seater Bus' },
                { label: '45 & 49 Seater Luxury Bus on Rent', trip: '45-Seater Luxury Bus' },
                { label: 'Innova Crysta 6+1 / 7-Seater Hire', trip: 'Innova Crysta (6+1 / 7-Seater)' },
                { label: 'Kia Carens 6 / 7-Seater Rental in Pune', trip: 'Kia Carens' },
                { label: 'Pune to Lonavala & Mahabaleshwar', trip: 'Lonavala & Sahyadri escapes' },
                { label: 'Pune to Goa Trip & Beaches Tour', trip: 'Goa Trip' },
                { label: 'Konkan Coast, Tarkarli & Ganpatipule', trip: 'Konkan Coastal Trip' },
                { label: 'Pune to Outstation & All-India Tours', trip: 'All-India pickup & drop' },
                { label: 'Tempo Traveller in Pimpri Chinchwad', trip: '17-Seater Bus' },
                { label: 'Corporate & Group Bus Service', trip: 'Corporate booking' },
                { label: 'Picnic & Dev Darshan Yatra Service', trip: '12 Jyotirlinga Tour' },
              ].map(({ label, trip }) => (
                <li key={label}>
                  <a href={enquiryFor(trip)}>
                    <BusFront size={13} aria-hidden="true" />
                    <span>{label}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="footer-contact">
            <h3>Booking enquiries</h3>
            <address>
              <p className="footer-person">{contactPerson}</p>
              <div className="footer-contact-links">
                <a href={telephone}>
                  <Phone size={16} aria-hidden="true" /> {phone}
                </a>
                <a href={secondaryTelephone}>
                  <Phone size={16} aria-hidden="true" /> {secondaryPhone}
                </a>
                <a href={defaultWhatsapp} target="_blank" rel="noreferrer">
                  <WhatsAppIcon size={16} /> WhatsApp <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </address>
            <a className="footer-enquiry" href="/contact/">
              Request a quote <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p suppressHydrationWarning>© {new Date().getFullYear()} Swara Tours &amp; Travels</p>
          <p className="footer-credit">
            Website Designed &amp; Developed by{' '}
            <a href="https://advaitdigital.co.in/" target="_blank" rel="noopener noreferrer">
              Advait Digital
            </a>
          </p>
          <div className="footer-links">
            <a href="/about/">About us</a>
            <a href="/tours/#photo-credits">Destination photo credits</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

export function QuickContact() {
  const [hideNearFooter, setHideNearFooter] = useState(true)
  const quickMessage = whatsappFor('Hello Swara Tours & Travels, I would like to ask about availability and a quote.')

  useLayoutEffect(() => {
    const footer = document.querySelector('.site-footer')
    if (!footer) {
      setHideNearFooter(false)
      return undefined
    }

    const rect = footer.getBoundingClientRect()
    setHideNearFooter(rect.top < window.innerHeight && rect.bottom > 0)

    if (typeof IntersectionObserver === 'undefined') return undefined
    const observer = new IntersectionObserver(
      ([entry]) => setHideNearFooter(entry.isIntersecting),
      { threshold: 0 },
    )
    observer.observe(footer)
    return () => observer.disconnect()
  }, [])

  const hiddenClass = hideNearFooter ? ' quick-contact-hidden' : ''

  return (
    <div className={'quick-contact-group' + hiddenClass} aria-hidden={hideNearFooter || undefined}>
      <a
        className="quick-contact quick-call"
        href={telephone}
        aria-label={'Call Swara at ' + phone}
        title="Call Swara"
        tabIndex={hideNearFooter ? -1 : undefined}
      >
        <Phone size={20} aria-hidden="true" />
        <span className="quick-label">Call {phone}</span>
      </a>
      <a
        className="quick-contact quick-whatsapp"
        href={quickMessage}
        target="_blank"
        rel="noreferrer"
        aria-label="Chat with Swara on WhatsApp"
        title="Chat on WhatsApp"
        tabIndex={hideNearFooter ? -1 : undefined}
      >
        <WhatsAppIcon size={24} />
        <span className="quick-label">WhatsApp</span>
      </a>
    </div>
  )
}
