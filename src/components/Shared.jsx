import { useCallback, useEffect, useRef, useState } from 'react'
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Phone,
  Quote,
  Star,
  X,
} from 'lucide-react'
import { enquiryFor, faqs, imagePath, phone, reviews, secondaryPhone, secondaryTelephone, telephone, whatsappFor } from '../data'

export function WhatsAppIcon({ size = 18 }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.77.46 3.5 1.34 5.02L2 22l5.1-1.34a9.98 9.98 0 0 0 4.94 1.3h.01c5.53 0 10.02-4.49 10.02-10.02C22.07 6.49 17.57 2 12.04 2Zm0 18.26h-.01a8.3 8.3 0 0 1-4.23-1.16l-.3-.18-3.03.8.81-2.95-.2-.31a8.26 8.26 0 0 1-1.27-4.44c0-4.57 3.72-8.29 8.29-8.29 2.21 0 4.29.86 5.86 2.43a8.24 8.24 0 0 1 2.43 5.86c0 4.57-3.72 8.28-8.35 8.28Zm4.55-6.21c-.25-.12-1.47-.73-1.7-.81-.23-.08-.39-.12-.56.12-.17.25-.64.81-.79.98-.14.17-.29.19-.54.06-.25-.12-1.05-.39-2-1.23-.74-.66-1.24-1.47-1.38-1.72-.14-.25-.02-.38.11-.51.11-.11.25-.29.37-.43.12-.15.17-.25.25-.42.08-.17.04-.31-.02-.44-.06-.12-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.43h-.48c-.17 0-.44.06-.67.31-.23.25-.88.86-.88 2.09 0 1.24.9 2.43 1.03 2.6.12.17 1.77 2.7 4.28 3.78.6.26 1.07.41 1.43.53.6.19 1.15.16 1.58.1.48-.07 1.47-.6 1.68-1.18.21-.58.21-1.08.15-1.18-.06-.11-.23-.17-.48-.29Z" />
    </svg>
  )
}

export function Photo({ name, alt, eager = false, ...props }) {
  return (
    <img
      src={imagePath(name)}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      decoding={eager ? 'sync' : 'async'}
      {...props}
    />
  )
}

export function PageIntro({ eyebrow, title, children }) {
  return (
    <div className="page-intro">
      {eyebrow && <div className="eyebrow intro-eyebrow">{eyebrow}</div>}
      <h1>{title}</h1>
      <p>{children}</p>
    </div>
  )
}

export function SectionHeading({ id, eyebrow, title, href, linkText }) {
  return (
    <div className="section-heading">
      <div>
        {eyebrow && <div className="eyebrow section-eyebrow">{eyebrow}</div>}
        <h2 id={id}>{title}</h2>
      </div>
      {href && linkText && (
        <a href={href} className="text-link">
          {linkText} <ArrowUpRight size={17} aria-hidden="true" />
        </a>
      )}
    </div>
  )
}

export function TourCard({ tour, href, detailed = false }) {
  const enquiryHref = href || enquiryFor(tour.title)
  const whatsappLink = whatsappFor(`Hello Swara Tours & Travels, I’d like details and a quote for ${tour.title}.`)

  return (
    <article className={'tour-card tour-' + tour.id + (tour.slug ? ' tour-' + tour.slug : '')}>
      <a className="tour-card-media" href={enquiryHref} aria-label={tour.title + ' details and enquiry'}>
        <div className="tour-image">
          <Photo name={tour.image} alt={tour.alt} eager />
        </div>
      </a>
      <div className="tour-body">
        <div className="tour-meta-row">
          <span className="eyebrow">{tour.category}</span>
        </div>
        <h3>
          <a href={enquiryHref}>{tour.title}</a>
        </h3>
        <p className="tour-desc">{tour.description}</p>
        <ul className="chip-list" aria-label="Destinations covered">
          {tour.destinations.map((place) => (
            <li key={place}>{place}</li>
          ))}
        </ul>
        {detailed && (
          <>
            <ul className="detail-list">
              {tour.highlights.map((item) => (
                <li key={item}>
                  <Check size={14} aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="tour-vehicle-note">
              <strong>Suggested options:</strong> {tour.recommendedVehicles} (AC / Non-AC)
            </p>
          </>
        )}
        <div className="card-actions">
          <a className="button button-primary button-sm" href={enquiryHref}>
            Plan this trip <ArrowUpRight size={16} aria-hidden="true" />
          </a>
          <a className="button button-whatsapp button-sm" href={whatsappLink} target="_blank" rel="noreferrer">
            <WhatsAppIcon size={16} /> WhatsApp
          </a>
        </div>
      </div>
    </article>
  )
}

export function PhotoLightbox({ items, activeIndex, open, onClose, onTurn, openerRef, label = 'Image preview' }) {
  const dialogRef = useRef(null)
  const closeBtnRef = useRef(null)
  const current = items[activeIndex] || items[0]
  const hasMultiple = items.length > 1

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return undefined

    if (open && !dialog.open) {
      dialog.showModal()
      requestAnimationFrame(() => closeBtnRef.current?.focus())
    } else if (!open && dialog.open) {
      dialog.close()
    }
    return undefined
  }, [open])

  function handleKeys(event) {
    if (!hasMultiple || !onTurn) return
    if (event.key === 'ArrowLeft') onTurn(-1)
    if (event.key === 'ArrowRight') onTurn(1)
  }

  function handleClose() {
    onClose()
    openerRef?.current?.focus()
  }

  return (
    <dialog
      ref={dialogRef}
      className="photo-dialog"
      aria-label={label}
      onKeyDown={handleKeys}
      onClose={handleClose}
      onClick={(event) => {
        if (event.target === dialogRef.current) dialogRef.current.close()
      }}
    >
      {open && current && (
        <div className="dialog-content">
          <button
            ref={closeBtnRef}
            type="button"
            className="gallery-control gallery-close"
            aria-label="Close preview"
            onClick={() => dialogRef.current?.close()}
          >
            <X size={24} />
          </button>
          <img src={imagePath(current.image)} alt={current.alt} />
          <div className="dialog-caption">
            {hasMultiple ? (
              <button type="button" className="gallery-control" aria-label="Previous photo" onClick={() => onTurn(-1)}>
                <ArrowLeft size={20} />
              </button>
            ) : (
              <span />
            )}
            <p aria-live="polite">{current.alt}</p>
            {hasMultiple ? (
              <button type="button" className="gallery-control" aria-label="Next photo" onClick={() => onTurn(1)}>
                <ArrowRight size={20} />
              </button>
            ) : (
              <a
                className="gallery-control gallery-external"
                href={imagePath(current.image)}
                target="_blank"
                rel="noreferrer"
                aria-label="Open full-size image in a new tab"
                title="Open full size"
              >
                <ExternalLink size={18} />
              </a>
            )}
          </div>
        </div>
      )}
    </dialog>
  )
}

function getInitials(name = '') {
  return name
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('')
}

function ReviewCard({ review }) {
  const { trip, quote, author, rating = 5 } = review
  const initials = getInitials(author)

  return (
    <li className="review-card">
      <div className="review-card-top">
        <div className="review-rating" role="img" aria-label={rating + ' out of 5 stars'}>
          {Array.from({ length: 5 }, (_, index) => {
            if (rating >= index + 1) {
              return <Star key={index} size={14} fill="currentColor" aria-hidden="true" />
            }
            if (rating >= index + 0.5) {
              return (
                <span key={index} className="review-star-half" aria-hidden="true">
                  <Star size={14} className="review-star-empty" fill="currentColor" />
                  <span className="review-star-fill">
                    <Star size={14} fill="currentColor" />
                  </span>
                </span>
              )
            }
            return <Star key={index} size={14} className="review-star-empty" fill="currentColor" aria-hidden="true" />
          })}
        </div>
        <Quote className="review-quote-icon" size={18} aria-hidden="true" />
      </div>
      <figure>
        <blockquote>
          <p>“{quote}”</p>
        </blockquote>
        <figcaption className="review-author">
          {initials && (
            <span className="review-avatar" aria-hidden="true">
              {initials}
            </span>
          )}
          <div className="review-meta">
            {author && <strong>{author}</strong>}
            <span>{trip}</span>
          </div>
        </figcaption>
      </figure>
    </li>
  )
}

export function Reviews() {
  const publishedReviews = reviews.filter(({ quote }) => Boolean(quote))
  const [visibleCount, setVisibleCount] = useState(3)
  const [activeIndex, setActiveIndex] = useState(0)
  const [paused, setPaused] = useState(false)
  const touchStartX = useRef(null)

  useEffect(() => {
    function syncVisible() {
      const w = window.innerWidth
      const next = w <= 639 ? 1 : w <= 1040 ? 2 : 3
      setVisibleCount((prev) => {
        if (prev !== next) {
          setActiveIndex((idx) => Math.min(idx, Math.max(0, publishedReviews.length - next)))
        }
        return next
      })
    }
    syncVisible()
    window.addEventListener('resize', syncVisible)
    return () => window.removeEventListener('resize', syncVisible)
  }, [publishedReviews.length])

  const maxIndex = Math.max(0, publishedReviews.length - visibleCount)

  const step = useCallback(
    (direction) => {
      if (maxIndex <= 0) return
      setActiveIndex((current) => {
        if (direction > 0) return current >= maxIndex ? 0 : current + 1
        return current <= 0 ? maxIndex : current - 1
      })
    },
    [maxIndex],
  )

  useEffect(() => {
    if (paused || maxIndex <= 0) return undefined
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return undefined
    const timer = window.setInterval(() => {
      step(1)
    }, 4200)
    return () => window.clearInterval(timer)
  }, [paused, maxIndex, step])

  if (!publishedReviews.length) return null

  function handleKeyDown(event) {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return
    event.preventDefault()
    step(event.key === 'ArrowLeft' ? -1 : 1)
  }

  function handleTouchStart(event) {
    touchStartX.current = event.changedTouches?.[0]?.clientX ?? null
  }

  function handleTouchEnd(event) {
    if (touchStartX.current === null) return
    const endX = event.changedTouches?.[0]?.clientX ?? touchStartX.current
    const delta = endX - touchStartX.current
    touchStartX.current = null
    if (Math.abs(delta) > 40) {
      step(delta < 0 ? 1 : -1)
    }
  }

  const totalDots = maxIndex + 1

  return (
    <section className="section reviews-section" aria-labelledby="reviews-title">
      <div className="shell">
        <div className="reviews-heading">
          <div className="eyebrow section-eyebrow">Customer reviews</div>
          <h2 id="reviews-title">What our travellers say</h2>
          <p className="reviews-subtitle">
            Feedback from family yatras, Goa &amp; Konkan road trips, and corporate group bookings across Pune.
          </p>
        </div>
        <div
          className="reviews-carousel"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onFocusCapture={() => setPaused(true)}
          onBlurCapture={(event) => {
            if (!event.currentTarget.contains(event.relatedTarget)) {
              setPaused(false)
            }
          }}
        >
          <button
            type="button"
            className="review-arrow"
            aria-label="Previous review"
            aria-controls="review-track"
            onClick={() => step(-1)}
          >
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
          <div
            className="review-viewport"
            tabIndex={0}
            role="region"
            aria-label="Customer reviews slider"
            onKeyDown={handleKeyDown}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <ul
              id="review-track"
              className="review-track"
              style={{ '--offset': activeIndex }}
            >
              {publishedReviews.map((review, index) => (
                <ReviewCard key={review.author + '-' + index} review={review} />
              ))}
            </ul>
          </div>
          <button
            type="button"
            className="review-arrow"
            aria-label="Next review"
            aria-controls="review-track"
            onClick={() => step(1)}
          >
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        </div>
        {totalDots > 1 && (
          <div className="review-dots" role="tablist" aria-label="Review slide pagination">
            {Array.from({ length: totalDots }, (_, idx) => (
              <button
                key={idx}
                type="button"
                className="review-dot"
                aria-label={'Show review slide ' + (idx + 1)}
                aria-current={idx === activeIndex ? 'true' : undefined}
                onClick={() => setActiveIndex(idx)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export function FaqSection({ items = faqs, title = 'Frequently asked questions', eyebrow = 'Trip guidance' }) {
  return (
    <section className="shell section" aria-labelledby="faq-title">
      <SectionHeading id="faq-title" eyebrow={eyebrow} title={title} href="/contact/" linkText="Ask a question" />
      <div className="faq-list">
        {items.map((item) => (
          <details key={item.question} className="faq-item">
            <summary>{item.question}</summary>
            <p>{item.answer}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export function QuotePanel({
  title = 'Need a custom travel plan?',
  description = 'Share your route, dates, and group size. We’ll help you choose an AC or Non-AC vehicle and share a clear quote.',
}) {
  return (
    <section className="quote-section" aria-labelledby="quote-title">
      <div className="shell quote-content">
        <h2 id="quote-title">{title}</h2>
        <p>{description}</p>
        <div className="quote-actions">
          <a className="button button-primary" href={enquiryFor('Custom trip')}>
            Get a quote <ArrowUpRight size={18} aria-hidden="true" />
          </a>
          <a className="button quote-call" href={telephone}>
            <Phone size={17} aria-hidden="true" /> Call {phone}
          </a>
          <a className="button quote-call" href={secondaryTelephone}>
            <Phone size={17} aria-hidden="true" /> Call {secondaryPhone}
          </a>
        </div>
      </div>
    </section>
  )
}

export function PhotoCredits({ items, summary = 'Photo credits', id, open, onToggle, note = 'Photos were resized and may be cropped in the layout.' }) {
  return (
    <div className="photo-credits" id={id}>
      <details open={open} onToggle={onToggle}>
        <summary>{summary}</summary>
        <ul>
          {items.map(([name, filename, author, license]) => (
            <li key={name}>
              <a
                href={'https://commons.wikimedia.org/wiki/File:' + encodeURIComponent(filename)}
                target="_blank"
                rel="noopener noreferrer"
              >
                {name} by {author}
              </a>
              {' · '}
              <a
                href={'https://creativecommons.org/' + license[1]}
                target="_blank"
                rel="noopener noreferrer"
              >
                {license[0]}
              </a>
            </li>
          ))}
        </ul>
        <p>{note}</p>
      </details>
    </div>
  )
}
