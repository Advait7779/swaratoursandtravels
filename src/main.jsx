import { StrictMode, useCallback, useEffect, useRef, useState } from 'react'
import { createRoot } from 'react-dom/client'
import {
  ArrowLeft, ArrowRight, ArrowUpRight, BusFront, CalendarDays, ChevronLeft, ChevronRight,
  CarFront, MapPin, Menu, MessageCircle, Phone, Quote, Route, Star, X, ZoomIn,
} from 'lucide-react'
import '@fontsource-variable/manrope/index.css'
import '@fontsource/instrument-serif/400.css'
import '@fontsource/instrument-serif/400-italic.css'
import { enquiryFor, fleet, imagePath, navigation, phone, photoCredits, photos, reviews, services, telephone, tours, whatsapp } from './data'
import './styles.css'

const pathname = window.location.pathname.replace(/index\.html$/, '').replace(/\/?$/, '/')

function Brand() {
  return (
    <a href="/" className="brand" aria-label="Swara Tours and Travels home">
      <img src={imagePath('swara-logo')} alt="" width="49" height="49" />
      <span><strong>Swara</strong><small>Tours &amp; Travels</small></span>
    </a>
  )
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const menuButton = useRef(null)

  function closeOnEscape(event) {
    if (event.key === 'Escape' && menuOpen) {
      setMenuOpen(false)
      menuButton.current.focus()
    }
  }

  return (
    <header className="site-header" onKeyDown={closeOnEscape}>
      <a className="skip-link" href="#main">Skip to content</a>
      <div className="shell header-inner">
        <Brand />
        <button ref={menuButton} type="button" className="menu-toggle" aria-expanded={menuOpen}
          aria-controls="primary-nav" aria-label={menuOpen ? 'Close menu' : 'Open menu'}
          onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
        <nav id="primary-nav" aria-label="Main navigation" className={'main-nav' + (menuOpen ? ' open' : '')}>
          {navigation.map(({ href, label }) => (
            <a key={href} href={href} aria-current={href === pathname ? 'page' : undefined}>{label}</a>
          ))}
          <a className="mobile-call" href={telephone}><Phone size={15} /> {phone}</a>
        </nav>
        <a className="header-call" href={telephone}><Phone size={15} /> <span>{phone}</span></a>
      </div>
    </header>
  )
}

function Footer() {
  return (
    <footer className="site-footer">
      <div className="shell">
        <div className="footer-main">
          <div className="footer-identity">
            <h2>Swara Tours &amp; Travels</h2>
            <p>Private road trips, sightseeing and vehicle bookings for families, friends and corporate groups.</p>
          </div>
          <div className="footer-services">
            <h3>Tour bookings</h3>
            <ul>
              {tours.map(({ id, category }) => (
                <li key={id}><a href={'/tours/?type=' + id}>{category}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer-services">
            <h3>Vehicle hire</h3>
            <ul>
              {['Tempo Traveller', 'Group bus booking', 'Car rental'].map((service) => (
                <li key={service}><a href={enquiryFor(service)}>{service}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer-contact">
            <h3>Booking enquiries</h3>
            <address>
              <p>Ashish Pansare</p>
              <div className="footer-contact-links">
                <a href={telephone}><Phone size={16} aria-hidden="true" /> {phone}</a>
                <a href={whatsapp}><MessageCircle size={16} aria-hidden="true" /> WhatsApp <ArrowUpRight size={14} aria-hidden="true" /></a>
              </div>
            </address>
            <a className="footer-enquiry" href="/contact/">Request a quote <ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} Swara Tours &amp; Travels</p>
          <div className="footer-links">
            <a href="/about/">About us</a>
            <a href="/tours/#photo-credits">Destination photo credits</a>
          </div>
        </div>
      </div>
    </footer>
  )
}

function Photo({ name, alt, eager = false, ...props }) {
  return <img src={imagePath(name)} alt={alt} loading={eager ? 'eager' : 'lazy'} decoding="async" {...props} />
}

function PageIntro({ title, children }) {
  return <div className="page-intro"><h1>{title}</h1><p>{children}</p></div>
}

function TourCard({ tour, href }) {
  return (
    <a className={'tour-card tour-' + tour.id} href={href} aria-label={tour.title + (href.startsWith('/contact') ? ' enquiry' : ' tours')}>
      <div className="tour-image"><Photo name={tour.image} alt={tour.alt} /></div>
      <div className="tour-info">
        <div>
          <span className="eyebrow">{tour.category}</span>
          <h3>{tour.title}</h3>
          <p>{tour.description}</p>
        </div>
        <span className="circle-arrow" aria-hidden="true"><ArrowUpRight size={19} /></span>
      </div>
    </a>
  )
}

function ReviewCard({ review }) {
  const { trip, quote, author, rating } = review

  return (
    <li className="review-card">
      {quote && rating ? (
        <div className="review-rating" role="img" aria-label={rating + ' out of 5 stars'}>
          {Array.from({ length: rating }, (_, index) => <Star key={index} size={16} fill="currentColor" aria-hidden="true" />)}
        </div>
      ) : <Quote className="review-quote-icon" size={24} aria-hidden="true" />}
      {quote ? (
        <figure>
          <blockquote><p>{quote}</p></blockquote>
          <figcaption>{author && <strong>{author}</strong>}<span>{trip}</span></figcaption>
        </figure>
      ) : (
        <div><h3>{trip}</h3><p className="review-pending">Review pending</p></div>
      )}
    </li>
  )
}

function Reviews() {
  const trackRef = useRef(null)
  const [edges, setEdges] = useState({ start: true, end: false })
  const hasPlaceholders = reviews.some(({ quote }) => !quote)

  const updateEdges = useCallback(() => {
    const track = trackRef.current
    const start = track.scrollLeft < 2
    const end = track.scrollWidth - track.clientWidth - track.scrollLeft < 2
    setEdges((previous) => previous.start === start && previous.end === end ? previous : { start, end })
  }, [])

  useEffect(() => {
    const observer = new ResizeObserver(updateEdges)
    observer.observe(trackRef.current)
    updateEdges()
    return () => observer.disconnect()
  }, [updateEdges])

  function move(direction) {
    const track = trackRef.current
    const [first, next] = track.children
    if (!next) return
    const step = next.offsetLeft - first.offsetLeft
    const current = Math.round(track.scrollLeft / step)
    track.scrollTo({ left: (current + direction) * step })
  }

  function handleKeyDown(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    move(event.key === 'ArrowLeft' ? -1 : 1)
  }

  return (
    <section className="section reviews-section" aria-labelledby="reviews-title">
      <div className="shell">
        <div className="reviews-heading">
          <h2 id="reviews-title">Customer reviews</h2>
          {hasPlaceholders && <p>Preview only. Customer reviews are pending.</p>}
        </div>
        <div className="reviews-carousel">
          <button type="button" className="review-arrow" aria-label="Previous reviews"
            aria-controls="review-track" aria-disabled={edges.start}
            onClick={() => { if (!edges.start) move(-1) }}>
            <ChevronLeft size={21} aria-hidden="true" />
          </button>
          <ul id="review-track" className="review-track" ref={trackRef} tabIndex={0}
            aria-label="Review cards" onScroll={updateEdges} onKeyDown={handleKeyDown}>
            {reviews.map((review, index) => <ReviewCard key={index} review={review} />)}
          </ul>
          <button type="button" className="review-arrow" aria-label="Next reviews"
            aria-controls="review-track" aria-disabled={edges.end}
            onClick={() => { if (!edges.end) move(1) }}>
            <ChevronRight size={21} aria-hidden="true" />
          </button>
        </div>
      </div>
    </section>
  )
}

function QuotePanel() {
  return (
    <section className="quote-section" aria-labelledby="quote-title">
      <div className="shell quote-content">
        <h2 id="quote-title">Need a custom travel plan?</h2>
        <p>Share your route, dates and group size. We’ll help you choose a vehicle and provide a quote.</p>
        <div className="quote-actions flex flex-wrap justify-center">
          <a className="button button-primary" href={enquiryFor('Custom trip')}>Get a quote <ArrowUpRight size={18} aria-hidden="true" /></a>
          <a className="button quote-call" href={telephone}><Phone size={17} aria-hidden="true" /> Call {phone}</a>
        </div>
      </div>
    </section>
  )
}

function Home() {
  return (
    <>
      <section className="shell hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <div className="eyebrow hero-label"><span></span> Private tours &amp; vehicle hire</div>
          <h1 id="home-title">Good company.<br /><em>Great journeys.</em></h1>
          <p>Weekend escapes, temple visits and group trips. Pick a place and we’ll help you get there.</p>
          <div className="hero-actions flex flex-wrap items-center">
            <a className="button button-primary" href="/tours/">Explore tours <ArrowUpRight size={19} /></a>
            <a className="text-link" href="/contact/">Plan a trip <ArrowRight size={16} /></a>
          </div>
        </div>
        <div className="hero-image">
          <Photo name="traveller-hero" alt="White Swara Traveller on a tree-lined road" eager fetchPriority="high" />
          <a href="/fleet/" className="hero-caption"><BusFront size={16} /> Swara Tempo Traveller <ArrowUpRight size={15} /></a>
        </div>
      </section>

      <div className="shell shortcuts grid sm:grid-cols-3">
        <a href="/tours/?type=hills"><MapPin /><span>Weekend getaways</span><ArrowUpRight className="shortcut-arrow" /></a>
        <a href="/tours/?type=darshan"><Route /><span>Dev Darshan</span><ArrowUpRight className="shortcut-arrow" /></a>
        <a href="/fleet/"><BusFront /><span>Group transport</span><ArrowUpRight className="shortcut-arrow" /></a>
      </div>

      <section className="shell section" aria-labelledby="featured-tours">
        <div className="section-heading">
          <h2 id="featured-tours">Where to next?</h2>
          <a href="/tours/" className="text-link">View all tours <ArrowUpRight size={17} /></a>
        </div>
        <div className="tour-grid grid sm:grid-cols-2 lg:grid-cols-3">
          {tours.slice(0, 3).map((tour) => <TourCard key={tour.id} tour={tour} href={'/tours/?type=' + tour.id} />)}
        </div>
      </section>

      <section className="shell section fleet-teaser">
        <div className="fleet-teaser-image"><Photo name="traveller-side" alt="A white Swara Tempo Traveller" /></div>
        <div className="fleet-teaser-copy">
          <h2>Room for everyone.</h2>
          <p>Book a Tempo Traveller, a group bus or a private car. Ask us about AC and non-AC options for your trip.</p>
          <a href="/fleet/" className="button button-primary">See our fleet <ArrowUpRight size={18} /></a>
        </div>
      </section>
      <section className="shell section trip-planning" aria-labelledby="trip-planning-title">
        <div className="section-heading">
          <h2 id="trip-planning-title">How to book</h2>
          <a href="/contact/" className="text-link">Send an enquiry <ArrowUpRight size={17} /></a>
        </div>
        <ol className="booking-steps grid sm:grid-cols-3">
          <li>
            <Route size={22} aria-hidden="true" />
            <h3>Share your route</h3>
            <p>Tell us your pickup point, destination and any stops you’d like to make.</p>
          </li>
          <li>
            <CalendarDays size={22} aria-hidden="true" />
            <h3>Add dates and group size</h3>
            <p>Include your travel and return dates, number of travellers and any vehicle preference.</p>
          </li>
          <li>
            <MessageCircle size={22} aria-hidden="true" />
            <h3>Ask for a quote</h3>
            <p>Send your enquiry on WhatsApp or call Ashish to discuss availability and pricing.</p>
          </li>
        </ol>
      </section>

      <Reviews />
      <QuotePanel />
    </>
  )
}

const initialFilter = new URLSearchParams(window.location.search).get('type')

function Tours() {
  const [filter, setFilter] = useState(tours.some(({ id }) => id === initialFilter) ? initialFilter : 'all')
  const shownTours = filter === 'all' ? tours : tours.filter(({ id }) => id === filter)

  function chooseFilter(id) {
    const url = new URL(window.location.href)
    if (id === 'all') url.searchParams.delete('type')
    else url.searchParams.set('type', id)
    window.history.replaceState(window.history.state, '', url)
    setFilter(id)
  }

  return (
    <div className="shell inner-page">
      <PageIntro title="Find your next trip.">Explore the coast, head for the hills or plan a Dev Darshan with your group.</PageIntro>
      <section aria-label="Tour options">
        <div className="filters flex flex-wrap" role="group" aria-label="Filter by tour type">
          {[{ id: 'all', category: 'All tours' }, ...tours].map(({ id, category }) => (
            <button key={id} type="button" aria-pressed={id === filter} onClick={() => chooseFilter(id)}>{category}</button>
          ))}
        </div>
        <div className="tour-grid grid sm:grid-cols-2 lg:grid-cols-3" key={filter}>
          {shownTours.map((tour) => <TourCard key={tour.id} tour={tour} href={enquiryFor(tour.title)} />)}
        </div>
      </section>
      <section className="brochure-panel section">
        <a className="brochure-image" href={imagePath('swara-destinations')} target="_blank" rel="noreferrer" aria-label="Open the Swara destination brochure">
          <Photo name="swara-destinations" alt="Swara brochure showing destinations, group tours and hotel booking" />
          <span className="brochure-zoom" aria-hidden="true"><ZoomIn size={20} /></span>
        </a>
        <div className="brochure-copy">
          <h2>Have a route in mind?</h2>
          <p>Tell us the places you’d like to visit. You can also ask about sightseeing, corporate tours and hotel bookings.</p>
          <a className="button button-primary" href={enquiryFor('Custom trip')}>Plan a custom trip <ArrowUpRight size={18} /></a>
        </div>
      </section>
      <div className="photo-credits" id="photo-credits">
        <details open={window.location.hash === '#photo-credits' ? true : undefined}>
          <summary>Destination photo credits</summary>
          <ul>
            {photoCredits.map(([name, filename, author, license]) => (
              <li key={name}><a href={'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(filename)}>{name} by {author}</a>
                {' · '}<a href={'https://creativecommons.org/' + license[1]}>{license[0]}</a>
              </li>
            ))}
          </ul>
          <p>Photos were resized and may be cropped in the layout.</p>
        </details>
      </div>
    </div>
  )
}

function PhotoGallery() {
  const [index, setIndex] = useState(0)
  const dialog = useRef(null)
  const opener = useRef(null)
  const active = photos[index]

  function turn(direction) {
    setIndex((current) => (current + direction + photos.length) % photos.length)
  }

  function showPhoto(event, position) {
    opener.current = event.currentTarget
    setIndex(position)
    dialog.current.showModal()
  }

  function handleKeys(event) {
    if (event.key === 'ArrowLeft') turn(-1)
    if (event.key === 'ArrowRight') turn(1)
  }

  return (
    <section className="section gallery">
      <div className="section-heading"><h2>A closer look</h2></div>
      <div className="gallery-grid grid grid-cols-2 sm:grid-cols-3">
        {photos.map((photo, position) => (
          <button type="button" key={photo.image} className="gallery-tile" onClick={(event) => showPhoto(event, position)}
            aria-label={'View photo: ' + photo.alt}>
            <Photo name={photo.image} alt="" />
            <span className="brochure-zoom" aria-hidden="true"><ZoomIn size={19} /></span>
          </button>
        ))}
      </div>
      <dialog ref={dialog} className="photo-dialog" aria-label="Fleet photo gallery" onKeyDown={handleKeys}
        onClose={() => opener.current?.focus()}
        onClick={(event) => { if (event.target === dialog.current) dialog.current.close() }}>
        <div className="dialog-content">
          <button type="button" autoFocus className="gallery-control gallery-close" aria-label="Close photo"
            onClick={() => dialog.current.close()}><X size={24} /></button>
          <img src={imagePath(active.image)} alt={active.alt} />
          <div className="dialog-caption">
            <button type="button" className="gallery-control" aria-label="Previous photo" onClick={() => turn(-1)}><ArrowLeft size={20} /></button>
            <p aria-live="polite">{active.alt}</p>
            <button type="button" className="gallery-control" aria-label="Next photo" onClick={() => turn(1)}><ArrowRight size={20} /></button>
          </div>
        </div>
      </dialog>
    </section>
  )
}

function Fleet() {
  return (
    <div className="shell inner-page">
      <PageIntro title="Our fleet">Tempo Traveller, bus and car bookings for family trips, group tours and corporate outings.</PageIntro>
      <section className="fleet-grid grid md:grid-cols-2" aria-label="Vehicle options">
        {fleet.map((vehicle) => (
          <article className="vehicle" key={vehicle.title}>
            <div className="vehicle-image"><Photo name={vehicle.image} alt={vehicle.alt} eager /></div>
            <div className="vehicle-copy">
              <h2>{vehicle.title}</h2>
              <p>{vehicle.description}</p>
              <a className="text-link" href={enquiryFor(vehicle.title)}>Check availability <ArrowUpRight size={17} /></a>
            </div>
          </article>
        ))}
      </section>
      <div className="rental-note">
        <CarFront size={25} />
        <div><h2>Private car rental</h2><p>Ask about car hire or AC and non-AC options for your route.</p></div>
        <a className="text-link" href={enquiryFor('Car rental')}>Enquire now <ArrowUpRight size={17} /></a>
      </div>
      <PhotoGallery />
    </div>
  )
}

function About() {
  return (
    <div className="shell inner-page">
      <PageIntro title="About us">Get to know Swara Tours &amp; Travels and the trips we can arrange for your group.</PageIntro>
      <section className="about-story" aria-labelledby="about-story-title">
        <div className="about-story-copy">
          <h2 id="about-story-title">Travel with Swara</h2>
          <p>We arrange private road trips for families, friends and corporate groups. Our tours include Dev Darshan in Tuljapur, visits to historic forts like Raigad and holidays along the Konkan coast.</p>
          <p>Have a different route in mind? Tell us where you’d like to go and when. We can help with custom trips, sightseeing and hotel bookings.</p>
        </div>
        <div className="about-story-image">
          <Photo name="traveller-road" alt="Swara’s white Tempo Traveller on a tree-lined road" eager />
        </div>
      </section>
      <section className="section about-services" aria-labelledby="about-services-title">
        <div className="section-heading"><h2 id="about-services-title">What we can arrange</h2></div>
        <ul className="booking-steps grid sm:grid-cols-3">
          <li>
            <MapPin size={22} aria-hidden="true" />
            <h3>Tours and sightseeing</h3>
            <p>Plan a temple visit, a hill-station getaway or a trip to the coast.</p>
            <a className="text-link" href="/tours/">Explore tours <ArrowUpRight size={16} /></a>
          </li>
          <li>
            <BusFront size={22} aria-hidden="true" />
            <h3>Private and group transport</h3>
            <p>Ask about car rentals, Tempo Travellers and group buses, with AC and non-AC options.</p>
            <a className="text-link" href="/fleet/">View our fleet <ArrowUpRight size={16} /></a>
          </li>
          <li>
            <Route size={22} aria-hidden="true" />
            <h3>Custom trips</h3>
            <p>Share your route, dates and group size so we can discuss your plans and provide a quote.</p>
            <a className="text-link" href={enquiryFor('Custom trip')}>Plan a trip <ArrowUpRight size={16} /></a>
          </li>
        </ul>
      </section>
    </div>
  )
}

function ContactForm() {
  const selectedTrip = new URLSearchParams(window.location.search).get('trip')
  const today = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Kolkata' }).format(new Date())

  function sendEnquiry(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const message = [
      'Hello Swara Tours & Travels, I’d like to enquire about a trip.',
      '',
      'Name: ' + data.get('name').trim(),
      'Trip or vehicle: ' + data.get('trip'),
      'Route: ' + data.get('route').trim(),
      'Travel date: ' + data.get('date'),
      'Travellers: ' + data.get('guests'),
      data.get('details').trim() && 'Notes: ' + data.get('details').trim(),
    ].filter((line, index) => line || index === 1).join('\n')
    window.location.assign(whatsapp + '?text=' + encodeURIComponent(message))
  }

  return (
    <form className="enquiry-form" onSubmit={sendEnquiry}>
      <h2>Trip details</h2>
      <div className="form-fields grid sm:grid-cols-2">
        <label>Your name<input name="name" autoComplete="name" required maxLength={100} pattern=".*\S.*" /></label>
        <label>Tour or vehicle
          <select name="trip" required defaultValue={services.includes(selectedTrip) ? selectedTrip : ''}>
            <option value="" disabled>Choose an option</option>
            {services.map((service) => <option key={service}>{service}</option>)}
          </select>
        </label>
        <label className="sm:col-span-2">Pickup and destination
          <input name="route" placeholder="e.g. Pune to Lonavala" required maxLength={180} pattern=".*\S.*" />
        </label>
        <label>Travel date<input type="date" name="date" min={today} required /></label>
        <label>Travellers<input name="guests" type="number" min="1" step="1" inputMode="numeric" required /></label>
        <label className="sm:col-span-2">Anything else? <span>(optional)</span>
          <textarea name="details" rows="3" maxLength={600} placeholder="Return date, extra stops or vehicle preferences" />
        </label>
      </div>
      <button className="button button-primary" type="submit"><MessageCircle size={19} /> Continue to WhatsApp <ArrowUpRight size={17} /></button>
      <p className="form-note">Review and send your enquiry in WhatsApp.</p>
    </form>
  )
}

function Contact() {
  return (
    <div className="shell inner-page">
      <PageIntro title="Let’s plan your trip.">Share your route, dates and group size to ask about availability and a quote.</PageIntro>
      <div className="contact-grid grid lg:grid-cols-[0.84fr_1.16fr]">
        <aside className="contact-aside">
          <div className="contact-details">
            <h2>Ashish Pansare</h2>
            <a className="contact-phone" href={telephone}><Phone size={18} /> {phone}</a>
            <a className="text-link" href={whatsapp}><MessageCircle size={18} /> Chat on WhatsApp <ArrowUpRight size={16} /></a>
          </div>
          <a className="brochure-image" href={imagePath('swara-brochure')} target="_blank" rel="noreferrer" aria-label="Open the Swara booking brochure">
            <Photo name="swara-brochure" alt="Swara travel brochure with available tours and booking number" />
            <span className="brochure-zoom" aria-hidden="true"><ZoomIn size={20} /></span>
          </a>
        </aside>
        <ContactForm />
      </div>
    </div>
  )
}

function QuickContact() {
  return (
    <>
      <a className="quick-contact quick-call" href={telephone} aria-label={'Call Swara at ' + phone} title="Call Swara">
        <Phone size={23} aria-hidden="true" />
      </a>
      <a className="quick-contact quick-whatsapp" href={whatsapp} aria-label="Chat with Swara on WhatsApp" title="Chat on WhatsApp">
        <span className="whatsapp-symbol" aria-hidden="true">
          <MessageCircle size={28} />
          <Phone size={13} />
        </span>
      </a>
    </>
  )
}

const pages = { '/': Home, '/tours/': Tours, '/fleet/': Fleet, '/about/': About, '/contact/': Contact }
const CurrentPage = pages[pathname] || Home

function App() {
  useEffect(() => {
    const hash = window.location.hash
    if (hash === '#main') document.getElementById('main').focus()
    if (hash === '#photo-credits') document.getElementById('photo-credits')?.scrollIntoView()
    if (hash === '#about-us' && pathname === '/') window.location.replace('/about/')
  }, [])

  return <><Header /><main id="main" tabIndex={-1}><CurrentPage /></main><Footer /><QuickContact /></>
}

createRoot(document.getElementById('root')).render(<StrictMode><App /></StrictMode>)

