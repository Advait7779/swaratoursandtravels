import { useEffect, useId, useRef, useState } from 'react'
import { ArrowUpRight, Check, ChevronDown, Copy, MapPin, Phone, ZoomIn } from 'lucide-react'
import { FaqSection, PageIntro, Photo, PhotoLightbox, SectionHeading, WhatsAppIcon } from '../components/Shared'
import {
  contactPerson,
  phone,
  secondaryPhone,
  secondaryTelephone,
  serviceRegion,
  services,
  telephone,
  whatsappBase,
  whatsappFor,
} from '../data'

const quickEnquiries = [
  '12 Jyotirlinga Tour',
  'Sade Teen Shaktipeeth Yatra',
  'Rajasthan Tour',
  'Lonavala & Sahyadri escapes',
  'Mumbai Darshan',
  'Ashtavinayak trip',
  'Ujjain MP Darshan',
  'Girnar Gujarat Darshan',
  'Tirupati Balaji Darshan',
  'Kerala & Munnar',
  'Goa Trip',
  'Konkan Coastal Trip',
  'Corporate booking',
  'Group booking',
  'Tour booking',
  'All-India pickup & drop',
  'Innova Crysta (6+1 / 7-Seater)',
  'Kia Carens (6 / 7-Seater)',
  '13 / 17 / 20-Seater Bus',
  '32 / 40 / 45 / 49-Seater Luxury Bus',
]

function ThemedSelect({ name, label, options, defaultValue = '', placeholder = 'Choose an option', required = false }) {
  const uid = useId()
  const labelId = uid + '-label'
  const triggerId = uid + '-trigger'
  const listboxId = uid + '-listbox'

  const [value, setValue] = useState(defaultValue)
  const [open, setOpen] = useState(false)
  const [invalid, setInvalid] = useState(false)
  const [activeIndex, setActiveIndex] = useState(() => Math.max(0, options.indexOf(defaultValue)))

  useEffect(() => {
    if (!defaultValue) return
    setValue(defaultValue)
    setActiveIndex(Math.max(0, options.indexOf(defaultValue)))
  }, [defaultValue, options])

  const containerRef = useRef(null)
  const triggerRef = useRef(null)
  const listRef = useRef(null)
  const suppressClickRef = useRef(false)

  useEffect(() => {
    if (!open) return undefined

    function handlePointerDown(event) {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setOpen(false)
      }
    }

    document.addEventListener('pointerdown', handlePointerDown)
    return () => document.removeEventListener('pointerdown', handlePointerDown)
  }, [open])

  useEffect(() => {
    if (!open || !listRef.current) return
    const activeEl = listRef.current.children[activeIndex]
    activeEl?.scrollIntoView({ block: 'nearest' })
  }, [open, activeIndex])

  function choose(option) {
    setValue(option)
    setInvalid(false)
    setOpen(false)
    triggerRef.current?.focus()
  }

  function handleKeyDown(event) {
    if (event.key === 'Escape') {
      if (open) {
        event.preventDefault()
        setOpen(false)
      }
      return
    }
    if (event.key === 'Tab') {
      setOpen(false)
      return
    }
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      if (!open) {
        const current = options.indexOf(value)
        setActiveIndex(current >= 0 ? current : 0)
        setOpen(true)
      } else {
        setActiveIndex((idx) => (idx + 1) % options.length)
      }
      return
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      if (!open) {
        const current = options.indexOf(value)
        setActiveIndex(current >= 0 ? current : options.length - 1)
        setOpen(true)
      } else {
        setActiveIndex((idx) => (idx - 1 + options.length) % options.length)
      }
      return
    }
    if (event.key === 'Home' && open) {
      event.preventDefault()
      setActiveIndex(0)
      return
    }
    if (event.key === 'End' && open) {
      event.preventDefault()
      setActiveIndex(options.length - 1)
      return
    }
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      event.stopPropagation()
      suppressClickRef.current = true
      window.setTimeout(() => {
        suppressClickRef.current = false
      }, 250)
      if (!open) {
        const current = options.indexOf(value)
        setActiveIndex(current >= 0 ? current : 0)
        setOpen(true)
      } else if (options[activeIndex]) {
        choose(options[activeIndex])
      }
    }
  }

  function handleKeyUp(event) {
    if (event.key === 'Enter' || event.key === ' ') {
      window.setTimeout(() => {
        suppressClickRef.current = false
      }, 0)
    }
  }

  return (
    <div className="field-group">
      <label id={labelId} htmlFor={triggerId}>
        {label}
      </label>
      <div ref={containerRef} className={'themed-select' + (open ? ' is-open' : '')}>
        <input
          className="select-proxy"
          name={name}
          value={value}
          required={required}
          tabIndex={-1}
          aria-hidden="true"
          onChange={() => {}}
          onInvalid={(event) => {
            event.preventDefault()
            setInvalid(true)
            setActiveIndex(0)
            setOpen(true)
            triggerRef.current?.focus()
          }}
        />
        <button
          id={triggerId}
          ref={triggerRef}
          type="button"
          className={
            'select-trigger' + (!value ? ' is-placeholder' : '') + (invalid ? ' is-invalid' : '')
          }
          aria-haspopup="listbox"
          aria-expanded={open}
          aria-controls={listboxId}
          aria-labelledby={labelId + ' ' + triggerId}
          aria-activedescendant={open ? listboxId + '-opt-' + activeIndex : undefined}
          aria-invalid={invalid || undefined}
          onClick={() => {
            if (suppressClickRef.current) {
              suppressClickRef.current = false
              return
            }
            if (!open) {
              const current = options.indexOf(value)
              setActiveIndex(current >= 0 ? current : 0)
            }
            setOpen((wasOpen) => !wasOpen)
          }}
          onKeyDown={handleKeyDown}
          onKeyUp={handleKeyUp}
        >
          <span className="select-value">{value || placeholder}</span>
          <ChevronDown size={16} aria-hidden="true" className="select-chevron" />
        </button>
        {open && (
          <ul id={listboxId} ref={listRef} role="listbox" className="select-menu" aria-labelledby={labelId}>
            {options.map((option, index) => {
              const isSelected = option === value
              const isHighlighted = index === activeIndex
              return (
                <li
                  key={option}
                  id={listboxId + '-opt-' + index}
                  role="option"
                  aria-selected={isSelected}
                  className={
                    'select-option' +
                    (isSelected ? ' is-selected' : '') +
                    (isHighlighted ? ' is-highlighted' : '')
                  }
                  onMouseEnter={() => setActiveIndex(index)}
                  onMouseDown={(event) => event.preventDefault()}
                  onClick={() => choose(option)}
                >
                  <span>{option}</span>
                  {isSelected && <Check size={15} aria-hidden="true" />}
                </li>
              )
            })}
          </ul>
        )}
      </div>
      {invalid && (
        <p className="field-error" role="alert">
          Please choose an option.
        </p>
      )}
    </div>
  )
}

function getTodayInIndia() {
  const parts = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).formatToParts(new Date())
  const byType = Object.fromEntries(parts.map(({ type, value }) => [type, value]))
  return `${byType.year}-${byType.month}-${byType.day}`
}

function ContactForm() {
  const [selectedTrip, setSelectedTrip] = useState('')
  const [today, setToday] = useState('')
  const [travelDate, setTravelDate] = useState('')
  const [returnDate, setReturnDate] = useState('')
  const [preparedEnquiry, setPreparedEnquiry] = useState(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const trip = new URLSearchParams(window.location.search).get('trip')
    if (trip && services.includes(trip)) {
      setSelectedTrip(trip)
    }
    setToday(getTodayInIndia())
  }, [])

  function sendEnquiry(event) {
    event.preventDefault()
    const data = new FormData(event.currentTarget)
    const contactPhone = data.get('phone')?.toString().trim()
    const returnDate = data.get('returnDate')?.toString().trim()
    const climate = data.get('climate')?.toString().trim()
    const details = data.get('details')?.toString().trim()

    const lines = [
      'Hello Swara Tours & Travels, I’d like to enquire about a trip.',
      '',
      'Name: ' + data.get('name').toString().trim(),
      contactPhone && 'Phone: ' + contactPhone,
      'Trip or vehicle: ' + data.get('trip'),
      climate && climate !== 'No preference' && 'Vehicle preference: ' + climate,
      'Route: ' + data.get('route').toString().trim(),
      'Travel date: ' + data.get('date'),
      returnDate && 'Return date: ' + returnDate,
      'Travellers: ' + data.get('guests'),
      details && 'Notes: ' + details,
    ].filter((line, index) => line || index === 1)

    const message = lines.join('\n')
    const url = whatsappBase + '?text=' + encodeURIComponent(message)
    setPreparedEnquiry({ message, url })
    setCopied(false)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  async function copyMessage() {
    if (!preparedEnquiry) return
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(preparedEnquiry.message)
        setCopied(true)
        return
      }
      const textarea = document.createElement('textarea')
      textarea.value = preparedEnquiry.message
      textarea.setAttribute('readonly', '')
      textarea.style.position = 'fixed'
      textarea.style.opacity = '0'
      document.body.appendChild(textarea)
      textarea.select()
      const ok = document.execCommand('copy')
      document.body.removeChild(textarea)
      setCopied(ok)
    } catch {
      setCopied(false)
    }
  }

  return (
    <form className="enquiry-form" onSubmit={sendEnquiry}>
      <h2>Trip details</h2>
      <p className="form-subcopy">Fill in your route and dates below to prepare an instant WhatsApp enquiry.</p>
      <div className="form-fields">
        <label>
          Your name
          <input
            name="name"
            autoComplete="name"
            required
            maxLength={100}
            pattern=".*\S.*"
            title="Please enter your name"
            placeholder="e.g. Rohan Kulkarni"
          />
        </label>
        <label>
          Phone number <span>(optional)</span>
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            maxLength={20}
            placeholder="e.g. +91 98XXX XXXXX"
          />
        </label>
        <ThemedSelect
          name="trip"
          label="Tour or vehicle"
          options={services}
          defaultValue={services.includes(selectedTrip) ? selectedTrip : ''}
          placeholder="Choose an option"
          required
        />
        <ThemedSelect
          name="climate"
          label="AC / Non-AC preference"
          options={['No preference', 'AC preferred', 'Non-AC preferred']}
          defaultValue="No preference"
        />
        <label className="field-span-2">
          Pickup and destination
          <input
            name="route"
            placeholder="e.g. Pune to Lonavala or Pune to Tuljapur"
            required
            maxLength={180}
            pattern=".*\S.*"
            title="Please enter your pickup point and destination"
          />
        </label>
        <label>
          Travel date
          <input
            type="date"
            name="date"
            min={today}
            required
            value={travelDate}
            onChange={(event) => {
              const nextDate = event.target.value
              setTravelDate(nextDate)
              if (returnDate && nextDate && returnDate < nextDate) {
                setReturnDate('')
              }
            }}
          />
        </label>
        <label>
          Return date <span>(optional)</span>
          <input
            type="date"
            name="returnDate"
            min={travelDate || today}
            value={returnDate}
            onChange={(event) => setReturnDate(event.target.value)}
          />
        </label>
        <label className="field-span-2">
          Number of travellers
          <input
            name="guests"
            type="number"
            min="1"
            step="1"
            inputMode="numeric"
            placeholder="e.g. 12"
            required
          />
        </label>
        <label className="field-span-2">
          Anything else? <span>(optional)</span>
          <textarea
            name="details"
            rows="3"
            maxLength={600}
            placeholder="Extra sightseeing stops, hotel booking help, luggage details, or pickup timings"
          />
        </label>
      </div>
      <button className="button button-primary" type="submit">
        <WhatsAppIcon size={19} /> Continue to WhatsApp <ArrowUpRight size={17} aria-hidden="true" />
      </button>
      <p className="form-note">Opens WhatsApp in a new tab with your trip details prefilled for quick review.</p>

      {preparedEnquiry && (
        <div className="enquiry-ready" role="status" aria-live="polite">
          <h3>Your enquiry is ready to send</h3>
          <pre>{preparedEnquiry.message}</pre>
          <div className="enquiry-ready-actions">
            <a className="button button-whatsapp button-sm" href={preparedEnquiry.url} target="_blank" rel="noreferrer">
              <WhatsAppIcon size={16} /> Open WhatsApp
            </a>
            <button type="button" className="button button-secondary button-sm" onClick={copyMessage}>
              {copied ? <Check size={15} aria-hidden="true" /> : <Copy size={15} aria-hidden="true" />}
              {copied ? 'Copied' : 'Copy message'}
            </button>
            <a className="text-link" href={telephone}>
              <Phone size={15} aria-hidden="true" /> {phone}
            </a>
            <a className="text-link" href={secondaryTelephone}>
              <Phone size={15} aria-hidden="true" /> {secondaryPhone}
            </a>
          </div>
        </div>
      )}
    </form>
  )
}

export default function Contact() {
  const [brochureOpen, setBrochureOpen] = useState(false)
  const brochureBtnRef = useRef(null)

  return (
    <>
      <div className="shell inner-page">
        <PageIntro title="Let’s plan your trip.">
          Share your route, travel dates, and group size to check vehicle availability and get a clear quote
          directly from {contactPerson}.
        </PageIntro>

        <div className="contact-grid">
          <aside className="contact-aside">
            <div className="contact-details">
              <div className="eyebrow section-eyebrow">Direct contact</div>
              <h2>{contactPerson}</h2>
              <a className="contact-phone" href={telephone}>
                <Phone size={18} aria-hidden="true" /> {phone}
              </a>
              <a className="contact-phone contact-phone-secondary" href={secondaryTelephone}>
                <Phone size={18} aria-hidden="true" /> {secondaryPhone}
              </a>
              <a
                className="text-link"
                href={whatsappFor('Hello Swara Tours & Travels, I would like to ask about a trip quote.')}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon size={18} /> Chat on WhatsApp <ArrowUpRight size={16} aria-hidden="true" />
              </a>
              <p className="contact-region">
                <MapPin size={16} aria-hidden="true" />
                <span>Serving pickups across {serviceRegion} and nearby outstation routes.</span>
              </p>

              <div className="checklist-box">
                <h3>Before you enquire</h3>
                <ul>
                  <li>
                    <Check size={14} aria-hidden="true" />
                    <span>Pickup city / area &amp; destination</span>
                  </li>
                  <li>
                    <Check size={14} aria-hidden="true" />
                    <span>Departure and expected return date</span>
                  </li>
                  <li>
                    <Check size={14} aria-hidden="true" />
                    <span>Group headcount &amp; AC / Non-AC choice</span>
                  </li>
                  <li>
                    <Check size={14} aria-hidden="true" />
                    <span>Any extra darshan or sightseeing stops</span>
                  </li>
                </ul>
              </div>
            </div>

            <button
              ref={brochureBtnRef}
              type="button"
              className="brochure-image brochure-trigger"
              onClick={() => setBrochureOpen(true)}
              aria-label="Enlarge the Swara booking brochure"
            >
              <Photo name="swara-brochure" alt="Swara Tours & Travels Pune booking brochure with tour packages and phone +91 91725 88398" />
              <span className="brochure-zoom" aria-hidden="true">
                <ZoomIn size={20} />
              </span>
            </button>
          </aside>

          <ContactForm />
        </div>

        <section className="section" aria-labelledby="quick-enquiries-title">
          <SectionHeading
            id="quick-enquiries-title"
            eyebrow="Instant WhatsApp links"
            title="Start a quick enquiry by category"
          />
          <div className="quick-topic-grid">
            {quickEnquiries.map((topic) => (
              <a
                key={topic}
                className="topic-pill"
                href={whatsappFor(`Hello Swara Tours & Travels, I would like availability and a quote for: ${topic}.`)}
                target="_blank"
                rel="noreferrer"
              >
                <WhatsAppIcon size={16} />
                <span>{topic}</span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </a>
            ))}
          </div>
        </section>
      </div>

      <FaqSection />
      <PhotoLightbox
        items={[{ image: 'swara-brochure', alt: 'Swara Tours & Travels booking brochure' }]}
        activeIndex={0}
        open={brochureOpen}
        onClose={() => setBrochureOpen(false)}
        openerRef={brochureBtnRef}
        label="Swara booking brochure"
      />
    </>
  )
}
