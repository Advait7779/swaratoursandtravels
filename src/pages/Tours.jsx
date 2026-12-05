import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Building2, Check, Compass, Hotel, ZoomIn } from 'lucide-react'
import { FaqSection, PageIntro, Photo, PhotoCredits, PhotoLightbox, QuotePanel, SectionHeading, TourCard } from '../components/Shared'
import { customExtras, enquiryFor, photoCredits, tourCategories, tours } from '../data'

export default function Tours() {
  const [filter, setFilter] = useState('all')
  const [brochureOpen, setBrochureOpen] = useState(false)
  const [creditsOpen, setCreditsOpen] = useState(false)
  const brochureBtnRef = useRef(null)
  const shownTours = filter === 'all' ? tours : tours.filter(({ id }) => id === filter)

  useEffect(() => {
    const initialFilter = new URLSearchParams(window.location.search).get('type')
    if (tourCategories.some(({ id }) => id === initialFilter)) {
      setFilter(initialFilter)
    }
    if (window.location.hash === '#photo-credits') {
      setCreditsOpen(true)
    }

    function handleHashChange() {
      if (window.location.hash === '#photo-credits') {
        setCreditsOpen(true)
        document.getElementById('photo-credits')?.scrollIntoView()
      }
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  function chooseFilter(id) {
    const url = new URL(window.location.href)
    if (id === 'all') url.searchParams.delete('type')
    else url.searchParams.set('type', id)
    window.history.replaceState(window.history.state, '', url)
    setFilter(id)
  }

  return (
    <>
      <div className="shell inner-page">
        <PageIntro title="Find your next trip.">
          Explore 12 Jyotirlinga, Sade Teen Shaktipeeth, Rajasthan Tour, Lonavala, Mumbai Darshan, Ashtavinayak,
          Tuljapur, Tirupati Balaji, Ujjain MP Darshan, Girnar Gujarat, Kerala Munnar, Goa Trip, Konkan Coast, and
          Raigad Fort—with All-India pickup &amp; drop and all types of bookings accepted.
        </PageIntro>

        <section aria-label="Tour options">
          <div className="filters" role="group" aria-label="Filter by tour type">
            {tourCategories.map(({ id, category }) => (
              <button key={id} type="button" aria-pressed={id === filter} onClick={() => chooseFilter(id)}>
                {category}
              </button>
            ))}
          </div>
          <div className="tour-grid tour-grid-two" key={filter}>
            {shownTours.map((tour) => (
              <TourCard key={tour.slug} tour={tour} href={enquiryFor(tour.title)} detailed />
            ))}
          </div>
        </section>

        <section id="custom-services" className="section" aria-labelledby="custom-services-title">
          <SectionHeading
            id="custom-services-title"
            eyebrow="All tour booking available"
            title="More ways to travel with Swara"
            href={enquiryFor('Custom trip')}
            linkText="Request custom itinerary"
          />
          <div className="extras-grid">
            {customExtras.map((extra, index) => {
              const icons = [Compass, Building2, Hotel]
              const Icon = icons[index] || Compass
              return (
                <article key={extra.title} className="info-card">
                  <div className="info-card-head">
                    <span className="icon-badge" aria-hidden="true">
                      <Icon size={20} />
                    </span>
                    <h3>{extra.title}</h3>
                  </div>
                  <p>{extra.description}</p>
                </article>
              )
            })}
          </div>
        </section>

        <section className="brochure-panel section" aria-labelledby="brochure-title">
          <button
            ref={brochureBtnRef}
            type="button"
            className="brochure-image brochure-trigger"
            onClick={() => setBrochureOpen(true)}
            aria-label="Enlarge the Swara destination brochure"
          >
            <Photo name="swara-destinations" alt="Swara Tours & Travels destinations brochure covering Dev Darshan, beaches, forts, hill stations & custom tours" />
            <span className="brochure-zoom" aria-hidden="true">
              <ZoomIn size={20} />
            </span>
          </button>
          <div className="brochure-copy">
            <div className="eyebrow section-eyebrow">Custom routes</div>
            <h2 id="brochure-title">Have a route in mind?</h2>
            <p>
              Tell us the places you’d like to visit—whether a single-day darshan, a weekend hill drive, or a
              multi-city coastal circuit. We also assist with sightseeing plans, corporate tours, and hotel bookings.
            </p>
            <ul className="detail-list brochure-points">
              <li>
                <Check size={14} aria-hidden="true" />
                <span>Custom pickups across Pune and nearby regions</span>
              </li>
              <li>
                <Check size={14} aria-hidden="true" />
                <span>AC &amp; Non-AC SUVs, MUVs, Tempo Travellers, and buses</span>
              </li>
            </ul>
            <a className="button button-primary" href={enquiryFor('Custom trip')}>
              Plan a custom trip <ArrowUpRight size={18} aria-hidden="true" />
            </a>
          </div>
        </section>

        <PhotoCredits
          id="photo-credits"
          items={photoCredits}
          summary="Destination photo credits"
          open={creditsOpen}
          onToggle={(event) => setCreditsOpen(event.currentTarget.open)}
        />
      </div>

      <FaqSection />
      <QuotePanel
        title="Planning a family trip or group tour?"
        description="Share your preferred destinations, dates, and passenger count—we’ll recommend the best vehicle and send a clear quote."
      />
      <PhotoLightbox
        items={[{ image: 'swara-destinations', alt: 'Swara Tours & Travels destinations and services brochure' }]}
        activeIndex={0}
        open={brochureOpen}
        onClose={() => setBrochureOpen(false)}
        openerRef={brochureBtnRef}
        label="Swara destination brochure"
      />
    </>
  )
}
