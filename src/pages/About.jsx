import { ArrowUpRight, Phone, ShieldCheck } from 'lucide-react'
import { PageIntro, Photo, QuotePanel, SectionHeading } from '../components/Shared'
import { aboutValues, contactPerson, phone, secondaryPhone, secondaryTelephone, serviceRegion, telephone } from '../data'

export default function About() {
  return (
    <>
      <div className="shell inner-page">
        <PageIntro title="About us">
          Your Journey, Our Priority. All types of cars &amp; buses (13 to 49-seater luxury coaches), corporate,
          group, and tour bookings with All-India pickup &amp; drop.
        </PageIntro>

        <section className="about-story" aria-labelledby="about-story-title">
          <div className="about-story-copy">
            <div className="eyebrow section-eyebrow">Our story</div>
            <h2 id="about-story-title">Travel with Swara</h2>
            <p>
              Led by {contactPerson} ({serviceRegion}), Swara Tours &amp; Travels arranges all types of road travel
              bookings—corporate bookings, group bookings, and private tour bookings. From 12 Jyotirlinga Tour, Sade
              Teen Shaktipeeth Yatra, Rajasthan Tour, Lonavala, Mumbai Darshan, and Ashtavinayak to Ujjain MP Darshan,
              Girnar Gujarat, Tirupati Balaji, Kerala Munnar, Goa Trip, Konkan Coast, and Raigad Fort, every journey is
              personally coordinated.
            </p>
            <p>
              All types of cars and buses are available in AC and Non-AC: Kia Carens (6 / 7-seater), Innova Crysta (6+1
              / 7-seater), plus 13, 17, 20, 32, and 40-seater buses and 45 &amp; 49-seater luxury buses with All-India
              pickup and drop.
            </p>
            <div className="teaser-actions">
              <a className="button button-primary" href="/contact/">
                Contact our office <ArrowUpRight size={18} aria-hidden="true" />
              </a>
              <div className="teaser-phones">
                <a className="text-link" href={telephone}>
                  <Phone size={16} aria-hidden="true" /> {phone}
                </a>
                <a className="text-link" href={secondaryTelephone}>
                  <Phone size={16} aria-hidden="true" /> {secondaryPhone}
                </a>
              </div>
            </div>
          </div>
          <div className="about-story-image">
            <Photo name="group-bus-side" alt="Swara Tours & Travels Pune 32, 40, 45 & 49-seater luxury group tourist buses" eager />
          </div>
        </section>

        <section className="section mission-grid" aria-label="Mission and promise">
          <article className="info-card">
            <div className="eyebrow section-eyebrow">Our mission</div>
            <h3>Comfortable, stress-free road travel</h3>
            <p>
              To provide clean, dependable AC and Non-AC vehicles with courteous drivers and clear, upfront quotes—making
              family trips, pilgrimages, and corporate travel straightforward to plan and enjoyable on the road.
            </p>
          </article>
          <article className="info-card">
            <div className="eyebrow section-eyebrow">Our promise</div>
            <h3>Flexible routes for every group size</h3>
            <p>
              From Kia Carens (6 / 7-seater) and Innova Crysta (6+1 / 7-seater) to 13, 17, 20, 32, 40, 45 &amp;
              49-seater luxury buses, we accept corporate, group, and tour bookings with All-India pickup &amp; drop.
            </p>
          </article>
        </section>

        <section className="section" aria-labelledby="values-title">
          <SectionHeading id="values-title" eyebrow="Our foundation" title="What guides every trip" />
          <div className="pillars-grid">
            {aboutValues.map((val) => (
              <article key={val.title} className="pillar-card">
                <ShieldCheck size={20} aria-hidden="true" />
                <h3>{val.title}</h3>
                <p>{val.description}</p>
              </article>
            ))}
          </div>
        </section>
      </div>

      <QuotePanel />
    </>
  )
}
