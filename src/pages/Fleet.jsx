import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, Briefcase, Check, Eye, Info, Phone, Snowflake, Users, ZoomIn } from 'lucide-react'
import { PageIntro, Photo, PhotoLightbox, QuotePanel, SectionHeading, WhatsAppIcon } from '../components/Shared'
import {
  bookingNotes,
  enquiryFor,
  fleet,
  fleetComparison,
  fleetGallery,
  phone,
  secondaryPhone,
  secondaryTelephone,
  telephone,
  whatsappFor,
} from '../data'

export default function Fleet() {
  const [activeIndex, setActiveIndex] = useState(0)
  const [previewOpen, setPreviewOpen] = useState(false)
  const [galleryFilter, setGalleryFilter] = useState('all')
  const [galleryOpen, setGalleryOpen] = useState(false)
  const [galleryIndex, setGalleryIndex] = useState(0)
  const previewBtnRef = useRef(null)
  const galleryOpenerRef = useRef(null)
  const active = fleet[activeIndex]

  useEffect(() => {
    const initialVehicleId = new URLSearchParams(window.location.search).get('vehicle')
    if (!initialVehicleId) return
    const idx = fleet.findIndex((item) => item.id === initialVehicleId)
    if (idx >= 0) setActiveIndex(idx)
  }, [])

  const filteredGallery =
    galleryFilter === 'all' ? fleetGallery : fleetGallery.filter((item) => item.category === galleryFilter)
  const exteriorCount = fleetGallery.filter((item) => item.category === 'exterior').length
  const interiorCount = fleetGallery.filter((item) => item.category === 'interior').length

  const waLink = whatsappFor(
    `Hello Swara Tours & Travels, I would like availability and a quote for ${active.title} (${active.seating}).`,
  )

  function turnPreview(direction) {
    setActiveIndex((current) => (current + direction + fleet.length) % fleet.length)
  }

  function turnGallery(direction) {
    if (!filteredGallery.length) return
    setGalleryIndex((current) => (current + direction + filteredGallery.length) % filteredGallery.length)
  }

  return (
    <>
      <div className="shell inner-page">
        <PageIntro title="Our fleet">
          Choose from Toyota Innova Crysta (6+1 / 7-seater), Kia Carens (6 / 7-seater), Force Travellers (13, 17
          &amp; 20-seater), and tourist &amp; luxury coaches (32, 40, 45 &amp; 49-seater) with All-India pickup
          &amp; drop.
        </PageIntro>

        <section aria-label="Interactive fleet vehicle selector">
          <div className="fleet-tabs" role="tablist" aria-label="Select vehicle or seater">
            {fleet.map((vehicle, index) => (
              <button
                key={vehicle.id}
                type="button"
                role="tab"
                aria-selected={index === activeIndex}
                className="fleet-tab"
                onClick={() => setActiveIndex(index)}
              >
                <span className="fleet-tab-name">{vehicle.tabLabel}</span>
                <span className="fleet-tab-badge">{vehicle.badge}</span>
              </button>
            ))}
            <a className="fleet-tab fleet-tab-all" href="#fleet-comparison">
              <span className="fleet-tab-name">All Fleet</span>
              <span className="fleet-tab-badge">13–49</span>
            </a>
          </div>

          <article key={active.id} className="fleet-showcase" role="tabpanel" aria-label={active.title}>
            <div className={'showcase-media showcase-media-' + active.fit}>
              <div className="showcase-photo-frame">
                <Photo name={active.image} alt={active.alt} eager />
              </div>
              <div className="showcase-media-bar">
                <span className="showcase-media-title">{active.title}</span>
                <button
                  ref={previewBtnRef}
                  type="button"
                  className="showcase-preview-btn"
                  onClick={() => setPreviewOpen(true)}
                  aria-label={'Preview ' + active.title + ' photo'}
                >
                  <Eye size={14} aria-hidden="true" /> Preview
                </button>
              </div>
            </div>

            <div className="showcase-details">
              <div className="showcase-eyebrow-row">
                <span className="eyebrow">{active.category}</span>
                {active.tag && <span className="showcase-reg">{active.tag}</span>}
              </div>
              <h2>{active.title}</h2>
              <p className="showcase-desc">{active.description}</p>

              <div className="showcase-stats">
                <div className="showcase-stat">
                  <span className="showcase-stat-label">
                    <Users size={14} aria-hidden="true" /> Seating
                  </span>
                  <strong>{active.seating}</strong>
                </div>
                <div className="showcase-stat">
                  <span className="showcase-stat-label">
                    <Snowflake size={14} aria-hidden="true" /> Climate
                  </span>
                  <strong>{active.climate}</strong>
                </div>
                <div className="showcase-stat">
                  <span className="showcase-stat-label">
                    <Briefcase size={14} aria-hidden="true" /> Best for
                  </span>
                  <strong>{active.idealFor}</strong>
                </div>
              </div>

              <div className="showcase-specs">
                <div className="showcase-specs-title">Key fleet specifications</div>
                <ul className="detail-list showcase-specs-grid">
                  {active.specs.map((spec) => (
                    <li key={spec}>
                      <Check size={14} aria-hidden="true" />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="showcase-actions">
                <a className="button button-primary button-sm" href={enquiryFor(active.service)}>
                  Book Vehicle <ArrowUpRight size={15} aria-hidden="true" />
                </a>
                <a className="button button-whatsapp button-sm" href={waLink} target="_blank" rel="noreferrer">
                  <WhatsAppIcon size={15} /> WhatsApp Enquiry
                </a>
                <a className="button button-outline button-sm" href={telephone}>
                  <Phone size={14} aria-hidden="true" /> Call: {phone}
                </a>
                <a className="button button-outline button-sm" href={secondaryTelephone}>
                  <Phone size={14} aria-hidden="true" /> Call: {secondaryPhone}
                </a>
              </div>
            </div>
          </article>
        </section>

        <section id="fleet-comparison" className="section" aria-labelledby="comparison-title">
          <SectionHeading
            id="comparison-title"
            eyebrow="Seating & vehicle guide"
            title="Compare vehicle options"
            href={enquiryFor('Custom trip')}
            linkText="Ask for vehicle advice"
          />
          <div className="table-scroll">
            <table className="fleet-table">
              <thead>
                <tr>
                  <th scope="col">Vehicle model / seater</th>
                  <th scope="col">Category</th>
                  <th scope="col">Best suited for</th>
                  <th scope="col">Climate options</th>
                  <th scope="col">Enquiry</th>
                </tr>
              </thead>
              <tbody>
                {fleetComparison.map((row) => (
                  <tr key={row.vehicle}>
                    <th scope="row">{row.vehicle}</th>
                    <td>{row.category}</td>
                    <td>{row.bestFor}</td>
                    <td>{row.climate}</td>
                    <td>
                      <a className="text-link table-link" href={enquiryFor(row.service)}>
                        Get quote <ArrowUpRight size={15} aria-hidden="true" />
                      </a>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="booking-policies" className="section policy-box" aria-labelledby="policies-title">
          <div className="policy-box-head">
            <Info size={20} aria-hidden="true" />
            <div>
              <div className="eyebrow section-eyebrow">Booking clarity</div>
              <h2 id="policies-title">Important booking &amp; quote notes</h2>
            </div>
          </div>
          <ol className="policy-list">
            {bookingNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ol>
        </section>

        <section id="fleet-gallery" className="section fleet-gallery-section" aria-labelledby="fleet-gallery-title">
          <SectionHeading
            id="fleet-gallery-title"
            eyebrow="Exterior & cabin showcase"
            title="Fleet, Urbania & interior gallery"
            href={enquiryFor('Force Urbania')}
            linkText="Enquire for a vehicle"
          />

          <div className="filters" role="group" aria-label="Filter gallery photos">
            <button
              type="button"
              aria-pressed={galleryFilter === 'all'}
              onClick={() => {
                setGalleryFilter('all')
                setGalleryIndex(0)
              }}
            >
              All photos ({fleetGallery.length})
            </button>
            <button
              type="button"
              aria-pressed={galleryFilter === 'exterior'}
              onClick={() => {
                setGalleryFilter('exterior')
                setGalleryIndex(0)
              }}
            >
              Exterior vehicles ({exteriorCount})
            </button>
            <button
              type="button"
              aria-pressed={galleryFilter === 'interior'}
              onClick={() => {
                setGalleryFilter('interior')
                setGalleryIndex(0)
              }}
            >
              Interiors &amp; seats ({interiorCount})
            </button>
          </div>

          <div className="fleet-gallery-grid">
            {filteredGallery.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                className="fleet-gallery-card"
                onClick={(event) => {
                  galleryOpenerRef.current = event.currentTarget
                  setGalleryIndex(idx)
                  setGalleryOpen(true)
                }}
                aria-label={'View full photo of ' + item.title}
              >
                <div className="fleet-gallery-media">
                  <Photo name={item.image} alt={item.alt} />
                  <span className="fleet-gallery-badge">{item.badge}</span>
                  <span className="fleet-gallery-zoom" aria-hidden="true">
                    <ZoomIn size={16} />
                  </span>
                </div>
                <div className="fleet-gallery-caption">
                  <strong>{item.title}</strong>
                  <span>{item.subtitle}</span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </div>

      <PhotoLightbox
        items={fleet}
        activeIndex={activeIndex}
        open={previewOpen}
        onClose={() => setPreviewOpen(false)}
        onTurn={turnPreview}
        openerRef={previewBtnRef}
        label="Fleet vehicle photo preview"
      />

      <PhotoLightbox
        items={filteredGallery}
        activeIndex={galleryIndex}
        open={galleryOpen}
        onClose={() => setGalleryOpen(false)}
        onTurn={turnGallery}
        openerRef={galleryOpenerRef}
        label="Fleet & interior gallery preview"
      />

      <QuotePanel
        title="Not sure which vehicle fits your group?"
        description="Tell us your headcount, luggage needs, and route—we’ll suggest the right AC or Non-AC vehicle and share a transparent quote."
      />
    </>
  )
}
