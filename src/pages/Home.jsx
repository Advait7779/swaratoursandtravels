import {
  ArrowRight,
  ArrowUpRight,
  Building2,
  BusFront,
  CarFront,
  Check,
  Compass,
  MapPin,
  Mountain,
  Route,
} from 'lucide-react'
import { Photo, QuotePanel, Reviews, SectionHeading, TourCard } from '../components/Shared'
import {
  enquiryFor,
  featuredTourSlugs,
  heroHighlights,
  tours,
  travelServices,
} from '../data'

const serviceIcons = {
  Compass,
  Route,
  Mountain,
  BusFront,
  CarFront,
  Building2,
}

const shortcutIcons = {
  MapPin,
  Route,
  BusFront,
  CarFront,
  Building2,
  Compass,
}

const heroShortcuts = [
  { href: '/tours/?type=hills', icon: 'MapPin', label: 'Lonavala & Munnar' },
  { href: enquiryFor('12 Jyotirlinga Tour'), icon: 'Route', label: '12 Jyotirlinga' },
  { href: enquiryFor('Sade Teen Shaktipeeth Yatra'), icon: 'Route', label: 'Shaktipeeth Yatra' },
  { href: enquiryFor('Rajasthan Tour'), icon: 'Compass', label: 'Rajasthan Tour' },
  { href: '/tours/?type=darshan', icon: 'Route', label: 'Ashtavinayak' },
  { href: enquiryFor('Goa Trip'), icon: 'Compass', label: 'Goa Trip' },
  { href: enquiryFor('Konkan Coastal Trip'), icon: 'MapPin', label: 'Konkan Coast Trip' },
  { href: '/fleet/?vehicle=traveller-20', icon: 'BusFront', label: '13–20 Seat Buses' },
  { href: '/fleet/?vehicle=bus-45', icon: 'BusFront', label: '32–49 Luxury Buses' },
  { href: '/fleet/?vehicle=crysta', icon: 'CarFront', label: 'Toyota Innova Crysta' },
  { href: '/fleet/?vehicle=carens', icon: 'CarFront', label: 'Kia Carens 7-Seater' },
  { href: '/tours/', icon: 'MapPin', label: 'Ujjain, Girnar & Tirupati' },
  { href: enquiryFor('Corporate booking'), icon: 'Building2', label: 'Corporate & All-India' },
]

export default function Home() {
  const featuredTours = featuredTourSlugs
    .map((slug) => tours.find((tour) => tour.slug === slug))
    .filter(Boolean)

  return (
    <>
      <section className="shell hero" aria-labelledby="home-title">
        <div className="hero-copy">
          <div className="eyebrow hero-label">
            <span></span> All-India pickup &amp; drop · Pune (MH 12)
          </div>
          <h1 id="home-title">
            Your Journey,
            <br />
            <em>Our Priority.</em>
          </h1>
          <ul className="hero-highlights" aria-label="Service highlights">
            {heroHighlights.map((item) => (
              <li key={item}>
                <Check size={14} aria-hidden="true" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <div className="hero-actions">
            <a className="button button-primary" href="/tours/">
              Explore tours <ArrowUpRight size={19} aria-hidden="true" />
            </a>
            <a className="text-link" href={enquiryFor('Tour booking')}>
              Get a free quote <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
        <div className="hero-image">
          <Photo name="traveller-road" alt="Swara Tours & Travels Pune MH 12 Force Tempo Traveller for All-India tours" eager fetchPriority="high" />
        </div>
      </section>

      <nav className="shell shortcuts" aria-label="Quick tour and fleet links">
        <div className="shortcuts-track">
          {[false, true].map((duplicate) => (
            <div className="shortcuts-group" key={duplicate ? 'clone' : 'primary'} aria-hidden={duplicate || undefined}>
              {heroShortcuts.map(({ href, icon, label }) => {
                const Icon = shortcutIcons[icon] || Compass
                return (
                  <a key={label} href={href} tabIndex={duplicate ? -1 : undefined}>
                    <Icon aria-hidden="true" />
                    <span>{label}</span>
                    <ArrowUpRight className="shortcut-arrow" aria-hidden="true" />
                  </a>
                )
              })}
            </div>
          ))}
        </div>
      </nav>

      <section className="shell section" aria-labelledby="featured-tours">
        <SectionHeading
          id="featured-tours"
          eyebrow="Popular routes & All-India tours"
          title="Where to next?"
          href="/tours/"
          linkText={'View all ' + tours.length + ' tours'}
        />
        <div className="tour-grid tour-grid-two">
          {featuredTours.map((tour) => (
            <TourCard key={tour.slug} tour={tour} href={enquiryFor(tour.title)} />
          ))}
        </div>
      </section>

      <section className="shell section" aria-labelledby="services-overview-title">
        <SectionHeading
          id="services-overview-title"
          eyebrow="Our travel services"
          title="Everything we arrange"
          href="/tours/"
          linkText="Explore all tours"
        />
        <div className="services-grid">
          {travelServices.map((service) => {
            const Icon = serviceIcons[service.icon] || Compass
            return (
              <article key={service.id} className="info-card">
                <div className="info-card-head">
                  <span className="icon-badge" aria-hidden="true">
                    <Icon size={20} />
                  </span>
                  <h3>{service.title}</h3>
                </div>
                <p>{service.summary}</p>
                <ul className="detail-list">
                  {service.points.map((point) => (
                    <li key={point}>
                      <Check size={14} aria-hidden="true" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <a className="text-link" href={service.href}>
                  {service.cta} <ArrowUpRight size={16} aria-hidden="true" />
                </a>
              </article>
            )
          })}
        </div>
      </section>

      <section className="shell section fleet-teaser" aria-labelledby="fleet-teaser-title">
        <div className="fleet-teaser-image">
          <Photo name="traveller-side" alt="Swara Tours Pune 13, 17 & 20-seater white Force Tempo Traveller on rent" />
        </div>
        <div className="fleet-teaser-copy">
          <div className="eyebrow section-eyebrow">All types of cars &amp; buses available</div>
          <h2 id="fleet-teaser-title">Room for everyone.</h2>
          <p>
            Choose from 13, 17, 20, 32, and 40-seater buses, 45 &amp; 49-seater luxury coaches, or private cars
            including Innova Crysta (6+1 / 7-seater) and Kia Carens (6 / 7-seater).
          </p>
          <ul className="detail-list fleet-teaser-list">
            <li>
              <Check size={14} aria-hidden="true" />
              <span>13, 17 &amp; 20-seater buses and 32, 40, 45 &amp; 49-seater luxury buses (AC &amp; Non-AC)</span>
            </li>
            <li>
              <Check size={14} aria-hidden="true" />
              <span>Toyota Innova Crysta (6+1 / 7-seater) &amp; Kia Carens (6 / 7-seater)</span>
            </li>
            <li>
              <Check size={14} aria-hidden="true" />
              <span>Corporate booking, group booking, tour booking &amp; All-India pickup &amp; drop</span>
            </li>
          </ul>
          <div className="teaser-actions">
            <a href="/fleet/" className="button button-primary">
              See our fleet <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a href={enquiryFor('17-Seater Bus')} className="text-link">
              Check availability <ArrowRight size={16} aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <Reviews />
      <QuotePanel />
    </>
  )
}
